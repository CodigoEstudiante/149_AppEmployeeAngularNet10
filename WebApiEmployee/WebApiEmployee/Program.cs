using Microsoft.EntityFrameworkCore;
using WebApiEmployee.Features.Employees;
using WebApiEmployee.Features.Positions;
using WebApiEmployee.Shared.Database;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();


builder.Services.AddDbContext<AppDbContext>(op =>
{
    op.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"));
});

builder.Services.AddScoped<EmployeeService>();
builder.Services.AddScoped<PositionService>();

builder.Services.AddCors( options =>
{
    options.AddPolicy("NewPolicy", app =>
    {
        app.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseCors("NewPolicy");
app.UseAuthorization();

app.MapControllers();

app.Run();
