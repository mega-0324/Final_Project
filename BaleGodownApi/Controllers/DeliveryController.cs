using Microsoft.AspNetCore.Mvc;
using BaleGodownApi.DTOs;
using BaleGodownApi.Services;

namespace BaleGodownApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DeliveryController : ControllerBase
{
    private readonly IDeliveryService _deliveryService;

    public DeliveryController(IDeliveryService deliveryService)
    {
        _deliveryService = deliveryService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<DeliveryReturnDto>>> GetAll()
    {
        var deliveries = await _deliveryService.GetAllDeliveriesAsync();
        return Ok(deliveries);
    }

    [HttpPost]
    public async Task<ActionResult<DeliveryReturnDto>> Create(DeliveryCreateDto dto)
    {
        var delivery = await _deliveryService.RecordDeliveryAsync(dto);
        return Created(string.Empty, delivery);
    }

    [HttpPost("bulk")]
    public async Task<ActionResult<IEnumerable<DeliveryReturnDto>>> RecordBulk(DeliveryBulkCreateDto dto)
    {
        var deliveries = await _deliveryService.RecordDeliveriesBulkAsync(dto);
        return Ok(deliveries);
    }

    [HttpPost("otp/verify")]
    public async Task<IActionResult> VerifyOtp(VerifyOtpDto dto)
    {
        var success = await _deliveryService.VerifyOtpAsync(dto);
        if (!success) return BadRequest(new { message = "Invalid or expired OTP." });
        return Ok(new { message = "OTP Verified Successfully" });
    }

    [HttpGet("otp/pending")]
    public async Task<ActionResult<IEnumerable<DeliveryOtpReturnDto>>> GetPendingOtps([FromQuery] string type)
    {
        var otps = await _deliveryService.GetPendingOtpsAsync(type);
        return Ok(otps);
    }
}
