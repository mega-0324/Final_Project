using Microsoft.AspNetCore.Mvc;
using BaleGodownApi.DTOs;
using BaleGodownApi.Services;

namespace BaleGodownApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PartyController : ControllerBase
{
    private readonly IPartyService _partyService;

    public PartyController(IPartyService partyService)
    {
        _partyService = partyService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<PartyReturnDto>>> GetAll()
    {
        var parties = await _partyService.GetAllPartiesAsync();
        return Ok(parties);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<PartyReturnDto>> GetById(int id)
    {
        var party = await _partyService.GetPartyByIdAsync(id);
        if (party == null) return NotFound();
        return Ok(party);
    }

    [HttpPost]
    public async Task<ActionResult<PartyReturnDto>> Create(PartyCreateDto dto)
    {
        var party = await _partyService.CreatePartyAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = party.Id }, party);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var result = await _partyService.DeletePartyAsync(id);
        if (!result) return NotFound();
        return NoContent();
    }
}
