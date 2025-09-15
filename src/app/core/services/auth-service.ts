import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { baseUrl } from '../apiroot/baseUrl';
import { IRegister } from '../interfaces/iregister';
import { ILogin } from '../interfaces/ilogin';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  constructor(private _httpClient:HttpClient) { }

  register(registerData:IRegister):Observable<any> {
    return this._httpClient.post(`${baseUrl}/api/users`,registerData)
  }

  login(loginData:ILogin):Observable<any> {
    return this._httpClient.post(`${baseUrl}/api/users`,loginData)

  }
 }
