namespace BaleGodownApi.Models;

public class PackTrack
{
    public int Id { get; set; }

    public int StaffId { get; set; }
    public Staff Staff { get; set; } = null!;

    public int BaleId { get; set; }
    public Bale Bale { get; set; } = null!;

    public DateTime PackingDate { get; set; }
}
