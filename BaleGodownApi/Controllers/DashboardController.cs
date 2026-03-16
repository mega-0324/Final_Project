using Microsoft.AspNetCore.Mvc;
using BaleGodownApi.Data;
using Microsoft.EntityFrameworkCore;
using BaleGodownApi.Models;

namespace BaleGodownApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DashboardController : ControllerBase
{
    private readonly AppDbContext _context;

    public DashboardController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("stats")]
    public async Task<IActionResult> GetStats()
    {
        var totalParties = await _context.Parties.CountAsync();
        var packingSlips = await _context.PackingSlips.CountAsync();
        var totalBales = await _context.Bales.CountAsync();
        var packedBales = await _context.Bales.CountAsync(b => b.Status == BaleStatus.Packed);
        var deliveredBales = await _context.Bales.CountAsync(b => b.Status == BaleStatus.Delivered);

        // Daily packing (last 7 days)
        var last7Days = Enumerable.Range(0, 7).Select(i => DateTime.UtcNow.Date.AddDays(-i)).Reverse().ToList();
        var dailyBales = new List<object>();

        foreach (var day in last7Days)
        {
            var count = await _context.PackTracks.CountAsync(pt => pt.PackingDate.Date == day.Date);
            dailyBales.Add(new { day = day.ToString("ddd"), bales = count });
        }

        // Party distribution
        var partyProduction = await _context.Bales
            .Include(b => b.Party)
            .GroupBy(b => b.Party.Name)
            .Select(g => new { name = g.Key, value = g.Count() })
            .ToListAsync();

        // Staff distribution (top packers)
        var staffStats = await _context.PackTracks
            .Include(pt => pt.Staff)
            .GroupBy(pt => pt.Staff.Name)
            .Select(g => new { name = g.Key, value = g.Count() })
            .ToListAsync();

        return Ok(new
        {
            totalParties,
            packingSlips,
            totalBales,
            packedBales,
            deliveredBales,
            dailyBales,
            partyProduction,
            staffStats
        });
    }
}
