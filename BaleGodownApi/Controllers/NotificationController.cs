using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BaleGodownApi.Data;
using BaleGodownApi.DTOs;
using BaleGodownApi.Models;

namespace BaleGodownApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class NotificationController : ControllerBase
{
    private readonly AppDbContext _context;

    public NotificationController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<NotificationReturnDto>>> GetNotifications()
    {
        var notifications = await _context.Notifications
            .OrderByDescending(n => n.CreatedAt)
            .Take(50)
            .Select(n => new NotificationReturnDto
            {
                Id = n.Id,
                Title = n.Title,
                Message = n.Message,
                PartyName = n.PartyName,
                TransportName = n.TransportName,
                CreatedAt = n.CreatedAt,
                IsRead = n.IsRead
            })
            .ToListAsync();

        return Ok(notifications);
    }

    [HttpPatch("{id}/toggle-read")]
    public async Task<IActionResult> ToggleRead(int id)
    {
        var notification = await _context.Notifications.FindAsync(id);
        if (notification == null) return NotFound();

        notification.IsRead = !notification.IsRead;
        await _context.SaveChangesAsync();

        return Ok(new { isRead = notification.IsRead });
    }
}
