using BaleGodownApi.DTOs;

namespace BaleGodownApi.Services;

public interface IPieceTypeService
{
    Task<IEnumerable<PieceTypeReturnDto>> GetAllPieceTypesAsync();
    Task<PieceTypeReturnDto> CreatePieceTypeAsync(PieceTypeCreateDto dto);
}
