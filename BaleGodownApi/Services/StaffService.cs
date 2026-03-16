using Microsoft.EntityFrameworkCore;
using BaleGodownApi.Data;
using BaleGodownApi.DTOs;
using BaleGodownApi.Models;

namespace BaleGodownApi.Services;

public class StaffService : IStaffService
{
    private readonly AppDbContext _context;

    public StaffService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<StaffReturnDto>> GetAllStaffAsync()
    {
        return await _context.Staffs
            .Select(s => new StaffReturnDto
            {
                Id = s.Id,
                Name = s.Name,
                Role = s.Role.ToString(),
                Phone = s.Phone,
                JoiningDate = s.JoiningDate
            })
            .ToListAsync();
    }

    public async Task<StaffReturnDto?> GetStaffByIdAsync(int id)
    {
        var s = await _context.Staffs.FindAsync(id);
        if (s == null) return null;

        return new StaffReturnDto
        {
            Id = s.Id,
            Name = s.Name,
            Role = s.Role.ToString(),
            Phone = s.Phone,
            JoiningDate = s.JoiningDate
        };
    }

    public async Task<StaffReturnDto> CreateStaffAsync(StaffCreateDto dto)
    {
        var staff = new Staff
        {
            Name = dto.Name,
            Role = dto.Role,
            Phone = dto.Phone,
            JoiningDate = DateTime.UtcNow
        };

        _context.Staffs.Add(staff);
        await _context.SaveChangesAsync();

        return new StaffReturnDto
        {
            Id = staff.Id,
            Name = staff.Name,
            Role = staff.Role.ToString(),
            Phone = staff.Phone,
            JoiningDate = staff.JoiningDate
        };
    }
}
