using Microsoft.EntityFrameworkCore;
using BaleGodownApi.Data;
using BaleGodownApi.DTOs;
using BaleGodownApi.Models;

namespace BaleGodownApi.Services;

public class DeliverySlipService : IDeliverySlipService
{
    private readonly AppDbContext _context;

    public DeliverySlipService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<DeliverySlipReturnDto>> GetAllDeliverySlipsAsync()
    {
        return await _context.DeliverySlips
            .Include(ds => ds.Party)
            .Include(ds => ds.PieceType)
            .Include(ds => ds.Pieces)
            .Select(ds => new DeliverySlipReturnDto
            {
                Id = ds.Id,
                PartyId = ds.PartyId,
                PartyName = ds.Party.Name,
                DeliveryDate = ds.DeliveryDate,
                TransportName = ds.TransportName,
                PieceTypeId = ds.PieceTypeId,
                PieceTypeName = ds.PieceType.Name,
                TotalPieces = ds.TotalPieces,
                TotalBundles = ds.TotalBundles,
                TotalMeter = ds.TotalMeter,
                Pieces = ds.Pieces.Select(p => new PieceReturnDto
                {
                    Id = p.Id,
                    PieceNumber = p.PieceNumber,
                    MeterLength = p.MeterLength
                }).ToList()
            })
            .ToListAsync();
    }

    public async Task<DeliverySlipReturnDto?> GetDeliverySlipByIdAsync(int id)
    {
        var ds = await _context.DeliverySlips
            .Include(x => x.Party)
            .Include(x => x.PieceType)
            .Include(x => x.Pieces)
            .FirstOrDefaultAsync(x => x.Id == id);

        if (ds == null) return null;

        return new DeliverySlipReturnDto
        {
            Id = ds.Id,
            PartyId = ds.PartyId,
            PartyName = ds.Party.Name,
            DeliveryDate = ds.DeliveryDate,
            TransportName = ds.TransportName,
            PieceTypeId = ds.PieceTypeId,
            PieceTypeName = ds.PieceType.Name,
            TotalPieces = ds.TotalPieces,
            TotalBundles = ds.TotalBundles,
            TotalMeter = ds.TotalMeter,
            Pieces = ds.Pieces.Select(p => new PieceReturnDto
            {
                Id = p.Id,
                PieceNumber = p.PieceNumber,
                MeterLength = p.MeterLength
            }).ToList()
        };
    }

    public async Task<DeliverySlipReturnDto> CreateDeliverySlipAsync(DeliverySlipCreateDto dto)
    {
        var totalPieces = dto.Pieces.Count;
        var totalMeter = dto.Pieces.Sum(p => p.MeterLength);

        var slip = new DeliverySlip
        {
            PartyId = dto.PartyId,
            PieceTypeId = dto.PieceTypeId,
            DeliveryDate = dto.DeliveryDate ?? DateTime.UtcNow,
            TransportName = dto.TransportName,
            TotalBundles = dto.TotalBundles,
            TotalPieces = totalPieces,
            TotalMeter = totalMeter,
            Pieces = dto.Pieces.Select(p => new Piece
            {
                PieceNumber = p.PieceNumber,
                MeterLength = p.MeterLength
            }).ToList()
        };

        _context.DeliverySlips.Add(slip);
        await _context.SaveChangesAsync();

        return await GetDeliverySlipByIdAsync(slip.Id) ?? throw new Exception("Failed to retrieve created slip.");
    }
}
