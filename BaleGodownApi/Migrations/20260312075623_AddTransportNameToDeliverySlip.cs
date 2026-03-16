using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BaleGodownApi.Migrations
{
    /// <inheritdoc />
    public partial class AddTransportNameToDeliverySlip : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "TransportName",
                table: "DeliverySlips",
                type: "text",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "TransportName",
                table: "DeliverySlips");
        }
    }
}
