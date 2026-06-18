import { Component, inject, OnInit, signal, TemplateRef } from '@angular/core';
import { PositionService } from '../../../Positions/Services/position-service';
import { EmployeeService } from '../../Services/employee-service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GetEmployeeResponse } from '../../../../Shared/Interfaces/get-employee-response';
import { GetPositionResponse } from '../../../../Shared/Interfaces/get-position-response';
import { EmployeeModel } from '../../Models/employee-model';
import { form, FormField, required, validate } from '@angular/forms/signals';
import { UpdateEmployeeRequest } from '../../../../Shared/Interfaces/update-employee-request';
import Swal from 'sweetalert2';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-list-employee-page',
  imports: [RouterLink, FormField],
  templateUrl: './list-employee-page.html',
  styleUrl: './list-employee-page.css',
})
export class ListEmployeePage implements OnInit {

  private positionService = inject(PositionService)
  private employeeService = inject(EmployeeService)
  private modalService = inject(NgbModal)

  employees = signal<GetEmployeeResponse[]>([])
  positions = signal<GetPositionResponse[]>([])

  employeeModel = signal<EmployeeModel>({
    employeeId: "0",
    fullName: "",
    email: "",
    birthDate: "",
    positionId: "0"
  })

  employeeForm = form(this.employeeModel, (schemaPath) => {
    required(schemaPath.fullName, { message: "Full Name is required" });
    required(schemaPath.email, { message: "Email is required" });
    required(schemaPath.birthDate, { message: "Birth Date is required" });
    validate(schemaPath.positionId, ({ value }) => {

      if (value().match("0")) return { kind: "equals", message: "Position is required" };

      return null;
    })
  })

  getPositions() {
    this.positionService.getAll().subscribe({
      next: response => {
        this.positions.set(response)
      },
      error: (e) => { console.log(e) }
    })
  }
  getEmployees() {
    this.employeeService.getAll().subscribe({
      next: response => {
        this.employees.set(response)
      },
      error: (e) => { console.log(e) }
    })
  }

  ngOnInit(): void {
    this.getPositions()
    this.getEmployees()
  }

  openModal(modalHtml: TemplateRef<any>, id: number) {
    this.employeeService.getById(id).subscribe({
      next: response => {
        const birthDate = new Date(response.birthDate)
        this.employeeModel.set({
          employeeId: response.employeeId.toString(),
          fullName: response.fullName,
          email: response.email,
          birthDate: birthDate.toISOString().split("T")[0],
          positionId: response.positionId.toString()
        })
      }, error: (e) => { console.log(e) }
    })
    this.modalService.open(modalHtml, { size: "lg" })
  }

  saveChanges() {
    const request: UpdateEmployeeRequest = {
      employeeId: Number(this.employeeForm.employeeId().value()),
      fullName: this.employeeForm.fullName().value(),
      email: this.employeeForm.email().value(),
      birthDate: this.employeeForm.birthDate().value(),
      positionId: Number(this.employeeForm.positionId().value())
    }

    this.employeeService.update(request).subscribe({
      next: response => {

        Swal.fire({
          text: "employee edited!",
          icon: "success"
        })
        this.modalService.dismissAll();
        this.getEmployees()
      },
      error: (e) => { console.log(e) }
    })

  }


  delete(id: number) {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        this.employeeService.delete(id).subscribe({
          next: response => {
            Swal.fire({ text: "employee removed!", icon: "success" })
            this.getEmployees()
          },
          error: (e) => { console.log(e) }
        })
      }
    });
  }
}
