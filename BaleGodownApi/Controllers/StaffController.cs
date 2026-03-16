using Microsoft.AspNetCore.Mvc;
using BaleGodownApi.DTOs;
using BaleGodownApi.Services;

namespace BaleGodownApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StaffController : ControllerBase
{
    private readonly IStaffService _staffService;

    public StaffController(IStaffService staffService)
    {
        _staffService = staffService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<StaffReturnDto>>> GetAll()
    {
        var staff = await _staffService.GetAllStaffAsync();
        return Ok(staff);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<StaffReturnDto>> GetById(int id)
    {
        var staff = await _staffService.GetStaffByIdAsync(id);
        if (staff == null) return NotFound();
        return Ok(staff);
    }

    [HttpPost]
    public async Task<ActionResult<StaffReturnDto>> Create(StaffCreateDto dto)
    {
        var staff = await _staffService.CreateStaffAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = staff.Id }, staff);
    }
}
