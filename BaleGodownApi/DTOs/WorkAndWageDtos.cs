namespace BaleGodownApi.DTOs;

public class PackTrackCreateDto
{
    public int StaffId { get; set; }
    public int BaleId { get; set; }
}

public class PackTrackReturnDto
{
    public int Id { get; set; }
    public int StaffId { get; set; }
    public string StaffName { get; set; } = string.Empty;
    public int BaleId { get; set; }
    public string BaleNumber { get; set; } = string.Empty;
    public DateTime PackingDate { get; set; }
}

public class WageCalculateDto
{
    public int StaffId { get; set; }
    public DateTime WeekStartDate { get; set; }
    public DateTime WeekEndDate { get; set; }
}

public class WageReturnDto
{
    public int Id { get; set; }
    public int StaffId { get; set; }
    public string StaffName { get; set; } = string.Empty;
    public DateTime WeekStartDate { get; set; }
    public DateTime WeekEndDate { get; set; }
    public int TotalBales { get; set; }
    public decimal RatePerBale { get; set; }
    public decimal TotalWage { get; set; }
}
