using Microsoft.EntityFrameworkCore;
using BaleGodownApi.Data;
using BaleGodownApi.DTOs;
using BaleGodownApi.Models;

namespace BaleGodownApi.Services;

public class PartyService : IPartyService
{
    private readonly AppDbContext _context;

    public PartyService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<PartyReturnDto>> GetAllPartiesAsync()
    {
        return await _context.Parties
            .Select(p => new PartyReturnDto
            {
                Id = p.Id,
                Name = p.Name,
                ContactPerson = p.ContactPerson,
                Phone = p.Phone,
                Address = p.Address,
                CreatedAt = p.CreatedAt
            })
            .ToListAsync();
    }

    public async Task<PartyReturnDto?> GetPartyByIdAsync(int id)
    {
        var p = await _context.Parties.FindAsync(id);
        if (p == null) return null;

        return new PartyReturnDto
        {
            Id = p.Id,
            Name = p.Name,
            ContactPerson = p.ContactPerson,
            Phone = p.Phone,
            Address = p.Address,
            CreatedAt = p.CreatedAt
        };
    }

    public async Task<PartyReturnDto> CreatePartyAsync(PartyCreateDto partyDto)
    {
        var party = new Party
        {
            Name = partyDto.Name,
            ContactPerson = partyDto.ContactPerson,
            Phone = partyDto.Phone,
            Address = partyDto.Address,
            CreatedAt = DateTime.UtcNow
        };

        _context.Parties.Add(party);
        await _context.SaveChangesAsync();

        return new PartyReturnDto
        {
            Id = party.Id,
            Name = party.Name,
            ContactPerson = party.ContactPerson,
            Phone = party.Phone,
            Address = party.Address,
            CreatedAt = party.CreatedAt
        };
    }

    public async Task<bool> DeletePartyAsync(int id)
    {
        var party = await _context.Parties.FindAsync(id);
        if (party == null) return false;

        _context.Parties.Remove(party);
        await _context.SaveChangesAsync();
        return true;
    }
}
