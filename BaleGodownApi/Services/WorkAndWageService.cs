using Microsoft.EntityFrameworkCore;
using BaleGodownApi.Data;
using BaleGodownApi.DTOs;
using BaleGodownApi.Models;

namespace BaleGodownApi.Services;

public class WorkAndWageService : IWorkAndWageService
{
    private readonly AppDbContext _context;

    public WorkAndWageService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<PackTrackReturnDto>> GetAllPackTracksAsync()
    {
        return await _context.PackTracks
            .Include(pt => pt.Staff)
            .Include(pt => pt.Bale)
            .Select(pt => new PackTrackReturnDto
            {
                Id = pt.Id,
                StaffId = pt.StaffId,
                StaffName = pt.Staff.Name,
                BaleId = pt.BaleId,
                BaleNumber = pt.Bale.BaleNumber,
                PackingDate = pt.PackingDate
            })
            .ToListAsync();
    }

    public async Task<PackTrackReturnDto> RecordPackTrackAsync(PackTrackCreateDto dto)
    {
        var track = new PackTrack
        {
            StaffId = dto.StaffId,
            BaleId = dto.BaleId,
            PackingDate = DateTime.UtcNow
        };

        _context.PackTracks.Add(track);
        
        // Optionally update Bale status to Packed if not already
        var bale = await _context.Bales.FindAsync(dto.BaleId);
        if (bale != null && bale.Status != BaleStatus.Packed)
        {
            bale.Status = BaleStatus.Packed;
        }

        await _context.SaveChangesAsync();

        var created = await _context.PackTracks
            .Include(pt => pt.Staff)
            .Include(pt => pt.Bale)
            .FirstAsync(pt => pt.Id == track.Id);

        return new PackTrackReturnDto
        {
            Id = created.Id,
            StaffId = created.StaffId,
            StaffName = created.Staff.Name,
            BaleId = created.BaleId,
            BaleNumber = created.Bale.BaleNumber,
            PackingDate = created.PackingDate
        };
    }

    public async Task<IEnumerable<WageReturnDto>> GetAllWagesAsync()
    {
        return await _context.Wages
            .Include(w => w.Staff)
            .Select(w => new WageReturnDto
            {
                Id = w.Id,
                StaffId = w.StaffId,
                StaffName = w.Staff.Name,
                WeekStartDate = w.WeekStartDate,
                WeekEndDate = w.WeekEndDate,
                TotalBales = w.TotalBales,
                RatePerBale = w.RatePerBale,
                TotalWage = w.TotalWage
            })
            .ToListAsync();
    }

    public async Task<WageReturnDto> CalculateAndSaveWageAsync(WageCalculateDto dto)
    {
        var staff = await _context.Staffs.FindAsync(dto.StaffId);
        if (staff == null) throw new Exception("Staff not found");

        var start = dto.WeekStartDate.Date;
        var end = dto.WeekEndDate.Date;
        int totalBalesCount = 0;

        if (staff.Role == StaffRole.PackingStaff)
        {
            var packTracks = await _context.PackTracks
                .AsNoTracking()
                .Where(pt => pt.StaffId == dto.StaffId)
                .ToListAsync();

            totalBalesCount = packTracks
                .Where(pt => pt.PackingDate.Date >= start && 
                             pt.PackingDate.Date <= end)
                .Count();
        }
        else if (staff.Role == StaffRole.DeliveryStaff)
        {
            var deliveries = await _context.Deliveries
                .AsNoTracking()
                .Where(d => d.StaffId == dto.StaffId && d.Status == "Delivered")
                .ToListAsync();

            totalBalesCount = deliveries
                .Where(d => d.DeliveryDate.Date >= start && 
                             d.DeliveryDate.Date <= end)
                .Count();
        }

        var ratePerBale = 32.0m;
        var totalWage = totalBalesCount * ratePerBale;

        var wage = new Wage
        {
            StaffId = dto.StaffId,
            WeekStartDate = dto.WeekStartDate,
            WeekEndDate = dto.WeekEndDate,
            TotalBales = totalBalesCount,
            RatePerBale = ratePerBale,
            TotalWage = totalWage
        };

        _context.Wages.Add(wage);
        await _context.SaveChangesAsync();

        var created = await _context.Wages
            .Include(w => w.Staff)
            .FirstAsync(w => w.Id == wage.Id);

        return new WageReturnDto
        {
            Id = created.Id,
            StaffId = created.StaffId,
            StaffName = created.Staff.Name,
            WeekStartDate = created.WeekStartDate,
            WeekEndDate = created.WeekEndDate,
            TotalBales = created.TotalBales,
            RatePerBale = created.RatePerBale,
            TotalWage = created.TotalWage
        };
    }
}
