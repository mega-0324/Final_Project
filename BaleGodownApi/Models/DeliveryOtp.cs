namespace BaleGodownApi.Models;

public class DeliveryOtp
{
    public int Id { get; set; }
    public int DeliveryId { get; set; }
    public string OtpCode { get; set; } = string.Empty;
    public string OtpType { get; set; } = string.Empty; // admin_verification, transport_verification
    public bool Verified { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
