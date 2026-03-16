namespace BaleGodownApi.Models;

public class Delivery
{
    public int Id { get; set; }

    public int StaffId { get; set; }
    public Staff Staff { get; set; } = null!;

    public int BaleId { get; set; }
    public Bale Bale { get; set; } = null!;

    public required string TransportName { get; set; }
    public DateTime DeliveryDate { get; set; }
    public string Status { get; set; } = "Created";
}
