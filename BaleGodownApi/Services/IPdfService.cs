using BaleGodownApi.DTOs;

namespace BaleGodownApi.Services;

public interface IPdfService
{
    byte[] GeneratePackingSlipPdf(PackingSlipReturnDto packingSlip);
}
