using Microsoft.AspNetCore.Mvc;
using BaleGodownApi.DTOs;
using BaleGodownApi.Services;

namespace BaleGodownApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PieceTypeController : ControllerBase
{
    private readonly IPieceTypeService _pieceTypeService;

    public PieceTypeController(IPieceTypeService pieceTypeService)
    {
        _pieceTypeService = pieceTypeService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<PieceTypeReturnDto>>> GetAll()
    {
        var types = await _pieceTypeService.GetAllPieceTypesAsync();
        return Ok(types);
    }

    [HttpPost]
    public async Task<ActionResult<PieceTypeReturnDto>> Create(PieceTypeCreateDto dto)
    {
        var type = await _pieceTypeService.CreatePieceTypeAsync(dto);
        return Created(string.Empty, type);
    }
}
