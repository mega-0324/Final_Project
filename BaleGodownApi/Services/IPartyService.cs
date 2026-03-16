using BaleGodownApi.DTOs;

namespace BaleGodownApi.Services;

public interface IPartyService
{
    Task<IEnumerable<PartyReturnDto>> GetAllPartiesAsync();
    Task<PartyReturnDto?> GetPartyByIdAsync(int id);
    Task<PartyReturnDto> CreatePartyAsync(PartyCreateDto partyDto);
    Task<bool> DeletePartyAsync(int id);
}
