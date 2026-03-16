using BaleGodownApi.DTOs;

namespace BaleGodownApi.Services;

public interface IPackingSlipService
{
    Task<IEnumerable<PackingSlipReturnDto>> GetAllPackingSlipsAsync();
    Task<PackingSlipReturnDto?> GetPackingSlipByIdAsync(int id);
    Task<PackingSlipReturnDto> CreatePackingSlipAsync(PackingSlipCreateDto dto);
}
