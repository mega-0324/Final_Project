using BaleGodownApi.DTOs;

namespace BaleGodownApi.Services;

public interface IDeliverySlipService
{
    Task<IEnumerable<DeliverySlipReturnDto>> GetAllDeliverySlipsAsync();
    Task<DeliverySlipReturnDto?> GetDeliverySlipByIdAsync(int id);
    Task<DeliverySlipReturnDto> CreateDeliverySlipAsync(DeliverySlipCreateDto dto);
}
