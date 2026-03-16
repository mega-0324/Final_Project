using Microsoft.EntityFrameworkCore;
using BaleGodownApi.Data;
using BaleGodownApi.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddSignalR();

// Enable CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        policy =>
        {
            policy.SetIsOriginAllowed(_ => true) // allow any origin
                  .AllowAnyHeader()
                  .AllowAnyMethod()
                  .AllowCredentials(); // needed for SignalR
        });
});

// Configure Entity Framework Core with PostgreSQL
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

// Register Services here
builder.Services.AddScoped<IPartyService, PartyService>();
builder.Services.AddScoped<IPieceTypeService, PieceTypeService>();
builder.Services.AddScoped<IStaffService, StaffService>();
builder.Services.AddScoped<IDeliverySlipService, DeliverySlipService>();
builder.Services.AddScoped<IPackingSlipService, PackingSlipService>();
builder.Services.AddScoped<IWorkAndWageService, WorkAndWageService>();
builder.Services.AddScoped<IDeliveryService, DeliveryService>();
builder.Services.AddScoped<IPdfService, PdfService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseCors("AllowAll");

app.UseAuthorization();

// Database Seeding
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var context = services.GetRequiredService<AppDbContext>();
    // Apply pending migrations automatically
    context.Database.Migrate();

    if (!context.PieceTypes.Any())
    {
        context.PieceTypes.AddRange(
            new BaleGodownApi.Models.PieceType { Name = "Plain" },
            new BaleGodownApi.Models.PieceType { Name = "Satin" },
            new BaleGodownApi.Models.PieceType { Name = "Rayon" },
            new BaleGodownApi.Models.PieceType { Name = "Diamond" },
            new BaleGodownApi.Models.PieceType { Name = "Dyeing" },
            new BaleGodownApi.Models.PieceType { Name = "Jacard" },
            new BaleGodownApi.Models.PieceType { Name = "Lurex" }
        );
        context.SaveChanges();
    }
}

app.MapControllers();
app.MapHub<BaleGodownApi.Hubs.NotificationHub>("/notificationHub");

app.Run();
