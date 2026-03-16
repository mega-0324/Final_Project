using Microsoft.EntityFrameworkCore;
using BaleGodownApi.Data;
using BaleGodownApi.DTOs;
using BaleGodownApi.Models;

using BaleGodownApi.Hubs;
using Microsoft.AspNetCore.SignalR;

namespace BaleGodownApi.Services;

public class DeliveryService : IDeliveryService
{
    private readonly AppDbContext _context;
    private readonly IHubContext<NotificationHub> _hubContext;

    public DeliveryService(AppDbContext context, IHubContext<NotificationHub> hubContext)
    {
        _context = context;
        _hubContext = hubContext;
    }

    public async Task<IEnumerable<DeliveryReturnDto>> GetAllDeliveriesAsync()
    {
        return await _context.Deliveries
            .Include(d => d.Staff)
            .Include(d => d.Bale)
            .Select(d => new DeliveryReturnDto
            {
                Id = d.Id,
                StaffId = d.StaffId,
                StaffName = d.Staff.Name,
                BaleId = d.BaleId,
                BaleNumber = d.Bale.BaleNumber,
                TransportName = d.TransportName,
                DeliveryDate = d.DeliveryDate,
                Status = d.Status
            })
            .ToListAsync();
    }

    public async Task<DeliveryReturnDto> RecordDeliveryAsync(DeliveryCreateDto dto)
    {
        var delivery = new Delivery
        {
            StaffId = dto.StaffId,
            BaleId = dto.BaleId,
            TransportName = dto.TransportName,
            DeliveryDate = DateTime.UtcNow
        };

        _context.Deliveries.Add(delivery);

        // Update Bale Status
        var bale = await _context.Bales.FindAsync(dto.BaleId);
        if (bale != null)
        {
            bale.Status = BaleStatus.Delivered;
        }

        await _context.SaveChangesAsync();

        var created = await _context.Deliveries
            .Include(d => d.Staff)
            .Include(d => d.Bale)
            .FirstAsync(d => d.Id == delivery.Id);

        return new DeliveryReturnDto
        {
            Id = created.Id,
            StaffId = created.StaffId,
            StaffName = created.Staff.Name,
            BaleId = created.BaleId,
            BaleNumber = created.Bale.BaleNumber,
            TransportName = created.TransportName,
            DeliveryDate = created.DeliveryDate,
            Status = created.Status
        };
    }

    public async Task<IEnumerable<DeliveryReturnDto>> RecordDeliveriesBulkAsync(DeliveryBulkCreateDto dto)
    {
        var deliveries = new List<Delivery>();
        foreach (var baleId in dto.BaleIds)
        {
            deliveries.Add(new Delivery
            {
                StaffId = dto.StaffId,
                BaleId = baleId,
                TransportName = dto.TransportName,
                DeliveryDate = DateTime.UtcNow,
                Status = "Created"
            });
        }

        _context.Deliveries.AddRange(deliveries);
        await _context.SaveChangesAsync(); // save to get IDs

        // Generate a single OTP code for this batch
        var rnd = new Random();
        var otpCode = rnd.Next(100000, 999999).ToString();

        foreach (var delivery in deliveries)
        {
            _context.DeliveryOtps.Add(new DeliveryOtp
            {
                DeliveryId = delivery.Id,
                OtpCode = otpCode,
                OtpType = "admin_verification",
                Verified = false
            });
        }
        await _context.SaveChangesAsync();

        // Refetch to get related entities
        var deliveryIds = deliveries.Select(d => d.Id).ToList();
        return await _context.Deliveries
            .Include(d => d.Staff)
            .Include(d => d.Bale)
            .Where(d => deliveryIds.Contains(d.Id))
            .Select(d => new DeliveryReturnDto
            {
                Id = d.Id,
                StaffId = d.StaffId,
                StaffName = d.Staff.Name,
                BaleId = d.BaleId,
                BaleNumber = d.Bale.BaleNumber,
                TransportName = d.TransportName,
                DeliveryDate = d.DeliveryDate,
                Status = d.Status
            }).ToListAsync();
    }

    public async Task<bool> VerifyOtpAsync(VerifyOtpDto dto)
    {
        var otps = await _context.DeliveryOtps
            .Where(o => o.OtpCode == dto.OtpCode && o.OtpType == dto.OtpType && !o.Verified)
            .ToListAsync();

        if (!otps.Any()) return false;

        var deliveryIds = otps.Select(o => o.DeliveryId).Distinct().ToList();
        var deliveries = await _context.Deliveries
            .Include(d => d.Bale)
            .Where(d => deliveryIds.Contains(d.Id))
            .ToListAsync();

        foreach (var otp in otps)
        {
            otp.Verified = true;
        }

        if (dto.OtpType == "admin_verification")
        {
            var nextOtpCode = new Random().Next(100000, 999999).ToString();
            foreach (var delivery in deliveries)
            {
                delivery.Status = "Out for Delivery";
                _context.DeliveryOtps.Add(new DeliveryOtp
                {
                    DeliveryId = delivery.Id,
                    OtpCode = nextOtpCode,
                    OtpType = "transport_verification",
                    Verified = false
                });
            }
        }
        else if (dto.OtpType == "transport_verification")
        {
            foreach (var delivery in deliveries)
            {
                delivery.Status = "Delivered";
                if (delivery.Bale != null)
                {
                    delivery.Bale.Status = BaleStatus.Delivered;
                }
            }

            // Group deliveries by Party to send Notifications
            var firstDel = deliveries.FirstOrDefault();
            if (firstDel != null)
            {
                var bale = await _context.Bales.Include(b => b.Party).FirstOrDefaultAsync(b => b.Id == firstDel.BaleId);
                var partyName = bale?.Party?.Name ?? "Unknown";
                
                var notification = new Notification
                {
                    Title = "Delivery Completed",
                    Message = $"Party {partyName} bales have been successfully delivered via {firstDel.TransportName}.",
                    PartyName = partyName,
                    TransportName = firstDel.TransportName,
                    CreatedAt = DateTime.UtcNow,
                    IsRead = false
                };
                _context.Notifications.Add(notification);
                await _context.SaveChangesAsync();

                await _hubContext.Clients.All.SendAsync("ReceiveNotification", new NotificationReturnDto
                {
                    Id = notification.Id,
                    Title = notification.Title,
                    Message = notification.Message,
                    PartyName = notification.PartyName,
                    TransportName = notification.TransportName,
                    CreatedAt = notification.CreatedAt,
                    IsRead = notification.IsRead
                });
            }
        }

        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<IEnumerable<DeliveryOtpReturnDto>> GetPendingOtpsAsync(string otpType)
    {
        var pendingOtps = await _context.DeliveryOtps
            .Where(o => o.OtpType == otpType && !o.Verified)
            .Select(o => new { o.OtpCode, o.DeliveryId })
            .ToListAsync();

        var codeGroups = pendingOtps.GroupBy(o => o.OtpCode).ToList();

        var result = new List<DeliveryOtpReturnDto>();

        foreach (var group in codeGroups)
        {
            var firstDelId = group.First().DeliveryId;
            var delivery = await _context.Deliveries
                .Include(d => d.Bale)
                .ThenInclude(b => b.Party)
                .FirstOrDefaultAsync(d => d.Id == firstDelId);

            if (delivery != null)
            {
                result.Add(new DeliveryOtpReturnDto
                {
                    DeliveryId = delivery.Id,
                    OtpCode = group.Key,
                    OtpType = otpType,
                    PartyName = delivery.Bale?.Party?.Name ?? "Unknown",
                    TransportName = delivery.TransportName,
                    BaleCount = group.Count()
                });
            }
        }

        return result.OrderByDescending(x => x.DeliveryId);
    }
}
