using BaleGodownApi.Models;

namespace BaleGodownApi.DTOs;

public class StaffCreateDto
{
    public required string Name { get; set; }
    public StaffRole Role { get; set; }
    public required string Phone { get; set; }
}

public class StaffReturnDto
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public string Role { get; set; } = string.Empty;
    public required string Phone { get; set; }
    public DateTime JoiningDate { get; set; }
}
