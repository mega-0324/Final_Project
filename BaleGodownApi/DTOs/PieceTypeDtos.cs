namespace BaleGodownApi.DTOs;

public class PieceTypeCreateDto
{
    public required string Name { get; set; }
}

public class PieceTypeReturnDto
{
    public int Id { get; set; }
    public required string Name { get; set; }
}
