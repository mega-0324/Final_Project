using Microsoft.AspNetCore.Mvc;
using BaleGodownApi.DTOs;
using BaleGodownApi.Services;

namespace BaleGodownApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PackingSlipController : ControllerBase
{
    private readonly IPackingSlipService _packingSlipService;
    private readonly IPdfService _pdfService;

    public PackingSlipController(IPackingSlipService packingSlipService, IPdfService pdfService)
    {
        _packingSlipService = packingSlipService;
        _pdfService = pdfService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<PackingSlipReturnDto>>> GetAll()
    {
        var slips = await _packingSlipService.GetAllPackingSlipsAsync();
        return Ok(slips);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<PackingSlipReturnDto>> GetById(int id)
    {
        var slip = await _packingSlipService.GetPackingSlipByIdAsync(id);
        if (slip == null) return NotFound();
        return Ok(slip);
    }

    [HttpPost]
    public async Task<ActionResult<PackingSlipReturnDto>> Create(PackingSlipCreateDto dto)
    {
        var slip = await _packingSlipService.CreatePackingSlipAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = slip.Id }, slip);
    }

    [HttpGet("{id}/print")]
    public async Task<IActionResult> PrintPackingSlip(int id)
    {
        var slip = await _packingSlipService.GetPackingSlipByIdAsync(id);
        if (slip == null) return NotFound();

        var pdfBytes = _pdfService.GeneratePackingSlipPdf(slip);
        return File(pdfBytes, "application/pdf", $"PackingSlip_{id}.pdf");
    }
}
