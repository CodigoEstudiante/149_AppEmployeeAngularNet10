import { Routes } from '@angular/router';
import { CreateEmployeePage } from './Features/Employees/Pages/create-employee-page/create-employee-page';
import { ListEmployeePage } from './Features/Employees/Pages/list-employee-page/list-employee-page';

export const routes: Routes = [
    { path: "create", component: CreateEmployeePage },
    { path: "", component: ListEmployeePage },
];
