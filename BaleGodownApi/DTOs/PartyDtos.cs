namespace BaleGodownApi.DTOs;

public class PartyCreateDto
{
    public required string Name { get; set; }
    public required string ContactPerson { get; set; }
    public required string Phone { get; set; }
    public string? Address { get; set; }
}

public class PartyReturnDto
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public required string ContactPerson { get; set; }
    public required string Phone { get; set; }
    public string? Address { get; set; }
    public DateTime CreatedAt { get; set; }
}
