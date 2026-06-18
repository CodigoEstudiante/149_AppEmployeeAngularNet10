using Microsoft.EntityFrameworkCore;
using WebApiEmployee.Shared.Database;
using WebApiEmployee.Shared.Models;

namespace WebApiEmployee.Features.Employees
{
    public class EmployeeService(AppDbContext _db)
    {
        public async Task<IEnumerable<GetEmployee>> GetAll()
        {
            var employees = await _db.Employee.Include(p => p.Position).ToListAsync();

           return employees.Select(e => new GetEmployee(
                EmployeeId: e.EmployeeId,
                 FullName: e.FullName,
                    Email: e.Email,
                    BirthDate: e.BirthDate,
                    PositionId: e.PositionId,
                    Position: e.Position.Name
                )).ToList();
        }

        public async Task<GetEmployee> GetById(int Id)
        {
            var e = await _db.Employee.Include(p => p.Position)
                .FirstAsync(e => e.EmployeeId == Id);

            return new GetEmployee(
                 EmployeeId: e.EmployeeId,
                  FullName: e.FullName,
                     Email: e.Email,
                     BirthDate: e.BirthDate,
                     PositionId: e.PositionId,
                     Position: e.Position.Name
                 );
        }

        public async Task Add(CreateEmployee request)
        {

            var employee = new Employee()
            {
                FullName = request.FullName,
                Email = request.Email,
                BirthDate = request.BirthDate,
                PositionId = request.PositionId
            };

            await _db.Employee.AddAsync(employee);
            await _db.SaveChangesAsync();

        }

        public async Task Update(UpdateEmployee request)
        {
            var employeeFound = await _db.Employee.FirstAsync(e => e.EmployeeId == request.EmployeeId);

            employeeFound.FullName = request.FullName;
            employeeFound.Email = request.Email;
            employeeFound.BirthDate = request.BirthDate;
            employeeFound.PositionId = request.PositionId;
          
            await _db.SaveChangesAsync();

        }

        public async Task Delete(int id)
        {
            var employeeFound = await _db.Employee.FirstAsync(e => e.EmployeeId == id);

            _db.Employee.Remove(employeeFound);
            await _db.SaveChangesAsync();

        }

    }
}
