using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;
using BaleGodownApi.DTOs;

namespace BaleGodownApi.Services;

public class PdfService : IPdfService
{
    public PdfService()
    {
        // Require QuestPDF license setup (Community is free for small/med)
        QuestPDF.Settings.License = LicenseType.Community;
    }

    public byte[] GeneratePackingSlipPdf(PackingSlipReturnDto packingSlip)
    {
        var document = Document.Create(container =>
        {
            container.Page(page =>
            {
                page.Size(PageSizes.A4);
                page.Margin(2, Unit.Centimetre);
                page.PageColor(Colors.White);
                page.DefaultTextStyle(x => x.FontSize(12));

                page.Header().Element(c => ComposeHeader(c, packingSlip));
                page.Content().Element(c => ComposeContent(c, packingSlip));
                page.Footer().Element(ComposeFooter);
            });
        });

        return document.GeneratePdf();
    }

    private void ComposeHeader(IContainer container, PackingSlipReturnDto packingSlip)
    {
        container.Row(row =>
        {
            row.RelativeItem().Column(column =>
            {
                column.Item().Text("BALE GODOWN AUTOMATION").FontSize(20).SemiBold().FontColor(Colors.Blue.Darken2);
                column.Item().Text("Packing Slip").FontSize(14).SemiBold();
                column.Item().PaddingTop(5).Text($"Party: {packingSlip.PartyName}").FontSize(14);
                column.Item().Text($"Date: {packingSlip.PackingDate:dd-MMM-yyyy}");
            });

            row.ConstantItem(100).Height(50).Placeholder(); // For Logo
        });
    }

    private void ComposeContent(IContainer container, PackingSlipReturnDto packingSlip)
    {
        container.PaddingVertical(1, Unit.Centimetre).Column(column =>
        {
            column.Spacing(5);

            column.Item().Row(row =>
            {
                row.RelativeItem().Text($"Total Meter: {packingSlip.TotalMeter} m");
                row.RelativeItem().Text($"Bale Average: {packingSlip.BaleAverageMeter} m");
                row.RelativeItem().Text($"Total Bales: {packingSlip.ExpectedBales}");
            });

            column.Item().PaddingTop(20).Table(table =>
            {
                table.ColumnsDefinition(columns =>
                {
                    columns.ConstantColumn(50);
                    columns.RelativeColumn();
                    columns.RelativeColumn();
                    columns.RelativeColumn();
                });

                table.Header(header =>
                {
                    header.Cell().Text("#");
                    header.Cell().Text("Bale Number");
                    header.Cell().Text("Meter");
                    header.Cell().Text("Status");

                    header.Cell().ColumnSpan(4).PaddingVertical(5).LineHorizontal(1).LineColor(Colors.Grey.Lighten2);
                });

                int index = 1;
                foreach (var bale in packingSlip.Bales)
                {
                    table.Cell().Text(index.ToString());
                    table.Cell().Text(bale.BaleNumber);
                    table.Cell().Text($"{bale.TotalMeter} m");
                    table.Cell().Text(bale.Status);
                    index++;
                }
            });
        });
    }

    private void ComposeFooter(IContainer container)
    {
        container.AlignCenter().Text(x =>
        {
            x.CurrentPageNumber();
            x.Span(" / ");
            x.TotalPages();
        });
    }
}
