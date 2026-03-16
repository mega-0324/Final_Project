namespace BaleGodownApi.Models;

public class Staff
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public StaffRole Role { get; set; }
    public required string Phone { get; set; }
    public DateTime JoiningDate { get; set; }

    // Navigation properties
    public ICollection<PackTrack> PackTracks { get; set; } = new List<PackTrack>();
    public ICollection<Wage> Wages { get; set; } = new List<Wage>();
    public ICollection<Delivery> Deliveries { get; set; } = new List<Delivery>();
}
