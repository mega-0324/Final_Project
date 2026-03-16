using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BaleGodownApi.Migrations
{
    /// <inheritdoc />
    public partial class UpdatePackingSlipPackingFields : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "PieceType",
                table: "PackingSlips",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<int>(
                name: "TotalPieces",
                table: "PackingSlips",
                type: "integer",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "PieceType",
                table: "PackingSlips");

            migrationBuilder.DropColumn(
                name: "TotalPieces",
                table: "PackingSlips");
        }
    }
}
