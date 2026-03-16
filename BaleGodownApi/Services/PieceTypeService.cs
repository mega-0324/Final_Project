using Microsoft.EntityFrameworkCore;
using BaleGodownApi.Data;
using BaleGodownApi.DTOs;
using BaleGodownApi.Models;

namespace BaleGodownApi.Services;

public class PieceTypeService : IPieceTypeService
{
    private readonly AppDbContext _context;

    public PieceTypeService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<PieceTypeReturnDto>> GetAllPieceTypesAsync()
    {
        return await _context.PieceTypes
            .Select(pt => new PieceTypeReturnDto
            {
                Id = pt.Id,
                Name = pt.Name
            })
            .ToListAsync();
    }

    public async Task<PieceTypeReturnDto> CreatePieceTypeAsync(PieceTypeCreateDto dto)
    {
        var type = new PieceType { Name = dto.Name };

        _context.PieceTypes.Add(type);
        await _context.SaveChangesAsync();

        return new PieceTypeReturnDto
        {
            Id = type.Id,
            Name = type.Name
        };
    }
}
