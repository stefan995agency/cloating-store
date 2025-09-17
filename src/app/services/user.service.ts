import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {UserModel} from '../models/user.model';
import {Observable} from 'rxjs';
import {UserResponseModel} from '../models/user-response.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private baseUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  register(user: UserModel): Observable<UserResponseModel> {
    return this.http.post<UserResponseModel>(`${this.baseUrl}/register`, user);
  }
}

