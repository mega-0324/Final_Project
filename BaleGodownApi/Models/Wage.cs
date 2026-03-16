namespace BaleGodownApi.Models;

public class Wage
{
    public int Id { get; set; }

    public int StaffId { get; set; }
    public Staff Staff { get; set; } = null!;

    public DateTime WeekStartDate { get; set; }
    public DateTime WeekEndDate { get; set; }
    public int TotalBales { get; set; }
    public decimal RatePerBale { get; set; } = 32.0m; // 32 rupees per bale
    public decimal TotalWage { get; set; }
}
