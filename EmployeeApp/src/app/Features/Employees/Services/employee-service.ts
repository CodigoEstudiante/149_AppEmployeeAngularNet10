import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { Observable } from 'rxjs';
import { GetEmployeeResponse } from '../../../Shared/Interfaces/get-employee-response';
import { CreateEmployeeRequest } from '../../../Shared/Interfaces/create-employee-request';
import { UpdateEmployeeRequest } from '../../../Shared/Interfaces/update-employee-request';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private http = inject(HttpClient)
  private endPoint = `${environment.apiUrl}/employee`

  getAll(): Observable<GetEmployeeResponse[]> {
    return this.http.get<GetEmployeeResponse[]>(this.endPoint);
  }

  getById(id: number): Observable<GetEmployeeResponse> {
    return this.http.get<GetEmployeeResponse>(`${this.endPoint}/${id}`);
  }
  create(request: CreateEmployeeRequest): Observable<void> {
    return this.http.post<void>(this.endPoint, request);
  }
  update(request: UpdateEmployeeRequest): Observable<void> {
    return this.http.put<void>(this.endPoint, request);
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endPoint}/${id}`);
  }


}
