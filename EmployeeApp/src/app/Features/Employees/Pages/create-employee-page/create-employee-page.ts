import { Component, inject, OnInit, signal } from '@angular/core';
import { PositionService } from '../../../Positions/Services/position-service';
import { EmployeeService } from '../../Services/employee-service';
import { EmployeeModel } from '../../Models/employee-model';
import { GetPositionResponse } from '../../../../Shared/Interfaces/get-position-response';
import { form, required, validate, FormField } from '@angular/forms/signals';
import { CreateEmployeeRequest } from '../../../../Shared/Interfaces/create-employee-request';
import Swal from 'sweetalert2';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-create-employee-page',
  imports: [FormField, RouterLink],
  templateUrl: './create-employee-page.html',
  styleUrl: './create-employee-page.css',
})
export class CreateEmployeePage implements OnInit {
  private positionService = inject(PositionService)
  private employeeService = inject(EmployeeService)

  positions = signal<GetPositionResponse[]>([]);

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

  ngOnInit(): void {
    this.positionService.getAll().subscribe({
      next: response => {
        // console.log(response)
        this.positions.set(response)
      },
      error: (e) => { console.log(e) }
    })
  }

  onSave() {

    const request: CreateEmployeeRequest = {
      fullName: this.employeeForm.fullName().value(),
      email: this.employeeForm.email().value(),
      birthDate: this.employeeForm.birthDate().value(),
      positionId: Number(this.employeeForm.positionId().value())
    }

    this.employeeService.create(request).subscribe({
      next: response => {
        this.resetForm();
        Swal.fire({
          text: "Registered employee",
          icon: "success"
        })
      },
      error: (e) => { console.log(e) }
    })
  }

  private resetForm(): void {
    this.employeeModel.set({
      employeeId: "0",
      fullName: "",
      email: "",
      birthDate: "",
      positionId: "0"
    })
    this.employeeForm().reset();
  }

}
