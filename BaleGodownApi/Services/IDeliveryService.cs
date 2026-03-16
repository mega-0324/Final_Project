using BaleGodownApi.DTOs;

namespace BaleGodownApi.Services;

public interface IDeliveryService
{
    Task<IEnumerable<DeliveryReturnDto>> GetAllDeliveriesAsync();
    Task<DeliveryReturnDto> RecordDeliveryAsync(DeliveryCreateDto dto);
    Task<IEnumerable<DeliveryReturnDto>> RecordDeliveriesBulkAsync(DeliveryBulkCreateDto dto);
    Task<bool> VerifyOtpAsync(VerifyOtpDto dto);
    Task<IEnumerable<DeliveryOtpReturnDto>> GetPendingOtpsAsync(string otpType);
}
