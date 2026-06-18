import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { GetPositionResponse } from '../../../Shared/Interfaces/get-position-response';

@Injectable({
  providedIn: 'root',
})
export class PositionService {

  private http = inject(HttpClient)
  private endPoint = `${environment.apiUrl}/position`

  getAll(): Observable<GetPositionResponse[]> {
    return this.http.get<GetPositionResponse[]>(this.endPoint);
  }
}
