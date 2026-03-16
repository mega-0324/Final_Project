using BaleGodownApi.DTOs;

namespace BaleGodownApi.Services;

public interface IStaffService
{
    Task<IEnumerable<StaffReturnDto>> GetAllStaffAsync();
    Task<StaffReturnDto?> GetStaffByIdAsync(int id);
    Task<StaffReturnDto> CreateStaffAsync(StaffCreateDto dto);
}
