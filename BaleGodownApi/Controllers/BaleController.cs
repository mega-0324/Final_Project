using Microsoft.AspNetCore.Mvc;
using BaleGodownApi.Data;
using BaleGodownApi.DTOs;
using BaleGodownApi.Models;
using Microsoft.EntityFrameworkCore;

namespace BaleGodownApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BaleController : ControllerBase
{
    private readonly AppDbContext _context;

    public BaleController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<BaleReturnDto>>> GetAll(int? partyId, string? status)
    {
        var query = _context.Bales.Include(b => b.Party).AsQueryable();

        if (partyId.HasValue)
        {
            query = query.Where(b => b.PartyId == partyId.Value);
        }

        if (!string.IsNullOrEmpty(status))
        {
            if (Enum.TryParse<BaleStatus>(status, true, out var bStatus))
            {
                query = query.Where(b => b.Status == bStatus);
            }
        }

        var result = await query.Select(b => new BaleReturnDto
        {
            Id = b.Id,
            PackingSlipId = b.PackingSlipId,
            PartyId = b.PartyId,
            PartyName = b.Party.Name,
            BaleNumber = b.BaleNumber,
            TotalMeter = b.TotalMeter,
            Status = b.Status.ToString()
        }).ToListAsync();

        return Ok(result);
    }
}
