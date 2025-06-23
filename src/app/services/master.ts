import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ResponseModel } from '../model/user.model';
import { UserService } from './user';

@Injectable({
  providedIn: 'root',
})
export class Master {
  apiUrl: string = 'https://api.freeprojectapi.com/api/SmartParking/';
  userServ = inject(UserService);

  constructor(private http: HttpClient) {}
  getSitesByClientId(): Observable<ResponseModel> {
    const ClineId = this.userServ.loggedUserData.extraId;
    return this.http.get<ResponseModel>(
      `${this.apiUrl}GetSitesByClientId?id=${ClineId}`
    );
  }
  getBuildingBySiteId(siteId: number): Observable<ResponseModel> {
    return this.http.get<ResponseModel>(
      `${this.apiUrl}GetBuildingBySiteId?id=${siteId}`
    );
  }
  getFloorByBuildingId(buildingId: number): Observable<ResponseModel> {
    return this.http.get<ResponseModel>(
      `${this.apiUrl}GetFloorsByBuildingId?id=${buildingId}`
    );
  }
  getAllParkingByFloor(floorId: number): Observable<ResponseModel> {
    return this.http.get<ResponseModel>(
      `${this.apiUrl}GetAllParkingByFloor?id=${floorId}`
    );
  }
  bookSpot(obj: any): Observable<ResponseModel> {
    return this.http.post<ResponseModel>(`${this.apiUrl}AddParking`, obj);
  }
  releaseSpot(obj: any): Observable<ResponseModel> {
    return this.http.post<ResponseModel>(`${this.apiUrl}MarExit`, obj);
  }
}
