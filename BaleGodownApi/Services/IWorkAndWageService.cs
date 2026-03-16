using BaleGodownApi.DTOs;

namespace BaleGodownApi.Services;

public interface IWorkAndWageService
{
    // Tracking Work
    Task<IEnumerable<PackTrackReturnDto>> GetAllPackTracksAsync();
    Task<PackTrackReturnDto> RecordPackTrackAsync(PackTrackCreateDto dto);

    // Wage Calculation
    Task<IEnumerable<WageReturnDto>> GetAllWagesAsync();
    Task<WageReturnDto> CalculateAndSaveWageAsync(WageCalculateDto dto);
}
