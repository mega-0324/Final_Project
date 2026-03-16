using Microsoft.EntityFrameworkCore;
using BaleGodownApi.Data;
using BaleGodownApi.DTOs;
using BaleGodownApi.Models;

namespace BaleGodownApi.Services;

public class PackingSlipService : IPackingSlipService
{
    private readonly AppDbContext _context;

    public PackingSlipService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<PackingSlipReturnDto>> GetAllPackingSlipsAsync()
    {
        return await _context.PackingSlips
            .Include(ps => ps.Party)
            .Include(ps => ps.Bales)
            .Select(ps => new PackingSlipReturnDto
            {
                Id = ps.Id,
                PartyId = ps.PartyId,
                PartyName = ps.Party.Name,
                PackingDate = ps.PackingDate,
                BaleAverageMeter = ps.BaleAverageMeter,
                TotalMeter = ps.TotalMeter,
                ExpectedBales = ps.ExpectedBales,
                PieceType = ps.PieceType,
                TotalPieces = ps.TotalPieces,
                Bales = ps.Bales.Select(b => new BaleReturnDto
                {
                    Id = b.Id,
                    PackingSlipId = b.PackingSlipId,
                    PartyId = b.PartyId,
                    PartyName = b.Party.Name,
                    BaleNumber = b.BaleNumber,
                    TotalMeter = b.TotalMeter,
                    Status = b.Status.ToString()
                }).ToList()
            })
            .ToListAsync();
    }

    public async Task<PackingSlipReturnDto?> GetPackingSlipByIdAsync(int id)
    {
        var ps = await _context.PackingSlips
            .Include(x => x.Party)
            .Include(x => x.Bales)
            .FirstOrDefaultAsync(x => x.Id == id);

        if (ps == null) return null;

        return new PackingSlipReturnDto
        {
            Id = ps.Id,
            PartyId = ps.PartyId,
            PartyName = ps.Party.Name,
            PackingDate = ps.PackingDate,
            BaleAverageMeter = ps.BaleAverageMeter,
            TotalMeter = ps.TotalMeter,
            ExpectedBales = ps.ExpectedBales,
            PieceType = ps.PieceType,
            TotalPieces = ps.TotalPieces,
            Bales = ps.Bales.Select(b => new BaleReturnDto
            {
                Id = b.Id,
                PackingSlipId = b.PackingSlipId,
                PartyId = b.PartyId,
                PartyName = ps.Party.Name,
                BaleNumber = b.BaleNumber,
                TotalMeter = b.TotalMeter,
                Status = b.Status.ToString()
            }).ToList()
        };
    }

    public async Task<PackingSlipReturnDto> CreatePackingSlipAsync(PackingSlipCreateDto dto)
    {
        if (dto.BaleAverageMeter <= 0) throw new ArgumentException("Bale average meter must be greater than 0");

        var expectedBales = (int)(dto.TotalMeter / dto.BaleAverageMeter);

        var slip = new PackingSlip
        {
            PartyId = dto.PartyId,
            PackingDate = DateTime.UtcNow,
            BaleAverageMeter = dto.BaleAverageMeter,
            TotalMeter = dto.TotalMeter,
            ExpectedBales = expectedBales,
            PieceType = dto.PieceType,
            TotalPieces = dto.TotalPieces,
            Bales = new List<Bale>()
        };

        // Determine the next starting bale sequence (globally or per party, globally is easier)
        var lastBale = await _context.Bales.OrderByDescending(b => b.Id).FirstOrDefaultAsync();
        int startIndex = 1000; // default start
        if (lastBale != null)
        {
            // Parse logic: BALE-1001 -> 1001
            var parts = lastBale.BaleNumber.Split('-');
            if (parts.Length == 2 && int.TryParse(parts[1], out int lastIndex))
            {
                startIndex = lastIndex;
            }
        }

        for (int i = 1; i <= expectedBales; i++)
        {
            startIndex++;
            slip.Bales.Add(new Bale
            {
                PartyId = dto.PartyId,
                BaleNumber = $"BALE-{startIndex}",
                TotalMeter = dto.BaleAverageMeter,
                Status = BaleStatus.Created
            });
        }

        _context.PackingSlips.Add(slip);
        await _context.SaveChangesAsync();

        return await GetPackingSlipByIdAsync(slip.Id) ?? throw new Exception("Failed to retrieve created slip.");
    }
}
