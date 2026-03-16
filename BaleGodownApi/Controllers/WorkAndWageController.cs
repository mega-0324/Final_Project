using Microsoft.AspNetCore.Mvc;
using BaleGodownApi.DTOs;
using BaleGodownApi.Services;

namespace BaleGodownApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class WorkAndWageController : ControllerBase
{
    private readonly IWorkAndWageService _workAndWageService;

    public WorkAndWageController(IWorkAndWageService workAndWageService)
    {
        _workAndWageService = workAndWageService;
    }

    [HttpGet("packtracks")]
    public async Task<ActionResult<IEnumerable<PackTrackReturnDto>>> GetAllPackTracks()
    {
        var tracks = await _workAndWageService.GetAllPackTracksAsync();
        return Ok(tracks);
    }

    [HttpPost("packtracks")]
    public async Task<ActionResult<PackTrackReturnDto>> RecordPackTrack(PackTrackCreateDto dto)
    {
        var track = await _workAndWageService.RecordPackTrackAsync(dto);
        return Created(string.Empty, track);
    }

    [HttpGet("wages")]
    public async Task<ActionResult<IEnumerable<WageReturnDto>>> GetAllWages()
    {
        var wages = await _workAndWageService.GetAllWagesAsync();
        return Ok(wages);
    }

    [HttpPost("wages/calculate")]
    public async Task<ActionResult<WageReturnDto>> CalculateWage(WageCalculateDto dto)
    {
        var wage = await _workAndWageService.CalculateAndSaveWageAsync(dto);
        return Created(string.Empty, wage);
    }
}
