using Microsoft.EntityFrameworkCore;
using BaleGodownApi.Models;

namespace BaleGodownApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Party> Parties { get; set; } = null!;
    public DbSet<PieceType> PieceTypes { get; set; } = null!;
    public DbSet<Staff> Staffs { get; set; } = null!;
    public DbSet<DeliverySlip> DeliverySlips { get; set; } = null!;
    public DbSet<Piece> Pieces { get; set; } = null!;
    public DbSet<PackingSlip> PackingSlips { get; set; } = null!;
    public DbSet<Bale> Bales { get; set; } = null!;
    public DbSet<PackTrack> PackTracks { get; set; } = null!;
    public DbSet<Wage> Wages { get; set; } = null!;
    public DbSet<Delivery> Deliveries { get; set; } = null!;
    public DbSet<DeliveryOtp> DeliveryOtps { get; set; } = null!;
    public DbSet<Notification> Notifications { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Piece to DeliverySlip relationship
        modelBuilder.Entity<Piece>()
            .HasOne(p => p.DeliverySlip)
            .WithMany(ds => ds.Pieces)
            .HasForeignKey(p => p.DeliverySlipId)
            .OnDelete(DeleteBehavior.Cascade);

        // Bale to PackingSlip relationship
        modelBuilder.Entity<Bale>()
            .HasOne(b => b.PackingSlip)
            .WithMany(ps => ps.Bales)
            .HasForeignKey(b => b.PackingSlipId)
            .OnDelete(DeleteBehavior.Cascade);

        // Required columns decimal configuration
        modelBuilder.Entity<DeliverySlip>().Property(d => d.TotalMeter).HasColumnType("decimal(18,2)");
        modelBuilder.Entity<Piece>().Property(p => p.MeterLength).HasColumnType("decimal(18,2)");
        modelBuilder.Entity<PackingSlip>().Property(p => p.BaleAverageMeter).HasColumnType("decimal(18,2)");
        modelBuilder.Entity<PackingSlip>().Property(p => p.TotalMeter).HasColumnType("decimal(18,2)");
        modelBuilder.Entity<Bale>().Property(b => b.TotalMeter).HasColumnType("decimal(18,2)");
        modelBuilder.Entity<Wage>().Property(w => w.RatePerBale).HasColumnType("decimal(18,2)");
        modelBuilder.Entity<Wage>().Property(w => w.TotalWage).HasColumnType("decimal(18,2)");
    }
}
