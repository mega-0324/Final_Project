namespace BaleGodownApi.DTOs;

public class DeliveryCreateDto
{
    public int StaffId { get; set; }
    public int BaleId { get; set; }
    public required string TransportName { get; set; }
}

public class DeliveryReturnDto
{
    public int Id { get; set; }
    public int StaffId { get; set; }
    public string StaffName { get; set; } = string.Empty;
    public int BaleId { get; set; }
    public string BaleNumber { get; set; } = string.Empty;
    public string TransportName { get; set; } = string.Empty;
    public DateTime DeliveryDate { get; set; }
    public string Status { get; set; } = string.Empty;
}

public class VerifyOtpDto
{
    public int DeliveryId { get; set; }
    public string OtpCode { get; set; } = string.Empty;
    public string OtpType { get; set; } = string.Empty; // admin_verification, transport_verification
}

public class DeliveryOtpReturnDto
{
    public int DeliveryId { get; set; }
    public string OtpCode { get; set; } = string.Empty;
    public string OtpType { get; set; } = string.Empty;
    public string PartyName { get; set; } = string.Empty;
    public string TransportName { get; set; } = string.Empty;
    public int BaleCount { get; set; }
}
