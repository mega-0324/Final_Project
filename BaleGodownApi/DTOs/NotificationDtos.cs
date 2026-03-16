namespace BaleGodownApi.DTOs;

public class NotificationReturnDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public string PartyName { get; set; } = string.Empty;
    public string TransportName { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public bool IsRead { get; set; }
}

public class DeliveryBulkCreateDto
{
    public required List<int> BaleIds { get; set; }
    public required string TransportName { get; set; }
    public int PartyId { get; set; }
    public int StaffId { get; set; } // The delivery staff ID
}
