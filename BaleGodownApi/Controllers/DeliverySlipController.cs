using Microsoft.AspNetCore.Mvc;
using BaleGodownApi.DTOs;
using BaleGodownApi.Services;

namespace BaleGodownApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DeliverySlipController : ControllerBase
{
    private readonly IDeliverySlipService _deliverySlipService;

    public DeliverySlipController(IDeliverySlipService deliverySlipService)
    {
        _deliverySlipService = deliverySlipService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<DeliverySlipReturnDto>>> GetAll()
    {
        var slips = await _deliverySlipService.GetAllDeliverySlipsAsync();
        return Ok(slips);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<DeliverySlipReturnDto>> GetById(int id)
    {
        var slip = await _deliverySlipService.GetDeliverySlipByIdAsync(id);
        if (slip == null) return NotFound();
        return Ok(slip);
    }

    [HttpPost]
    public async Task<ActionResult<DeliverySlipReturnDto>> Create(DeliverySlipCreateDto dto)
    {
        var slip = await _deliverySlipService.CreateDeliverySlipAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = slip.Id }, slip);
    }
}
