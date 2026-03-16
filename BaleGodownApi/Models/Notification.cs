namespace BaleGodownApi.Models;

public class Notification
{
    public int Id { get; set; }
    public required string Title { get; set; }
    public required string Message { get; set; }
    public string PartyName { get; set; } = string.Empty;
    public string TransportName { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public bool IsRead { get; set; } = false;
}
