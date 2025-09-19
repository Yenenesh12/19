import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ChangePasswordDto, UserDto } from '../../shared/models/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {
   private apiUrl = `${environment.apiUrl}/User`;
  constructor(private http: HttpClient) { }

  signup(UserCreateDto: FormData) {
    return this.http.post(`${environment.apiUrl}/User/Signup`, UserCreateDto);
  }

 getAllUsers(): Observable<UserDto[]> {
    return this.http.get<UserDto[]>(`${this.apiUrl}/GetAll`);
  }

  getUserById(id: string): Observable<UserDto> {
    return this.http.get<UserDto>(`${this.apiUrl}/GetById/${id}`);
  }

 updateUser(UpdateUserDto: FormData): Observable<any> {
  return this.http.put(`${this.apiUrl}/Update`, UpdateUserDto);
}
// updateUser(formData: FormData): Observable<any> {
//   // Don't set Content-Type; Angular will handle it
//   return this.http.put(`${this.apiUrl}/Update`, formData);
// }


  deleteUser(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/Delete/${id}`);
  }

approveUser(user: UserDto): Observable<any> {
  const formData = new FormData();
  formData.append('Id', user.id);        // required
  formData.append('IsActive', 'true');   // approve the user

  // Optional: include username if your backend requires it
  if (user.username) formData.append('Username', user.username);

  // Do NOT include password or photo for approval
  return this.updateUser(formData);
}

//  approveUser(user: UserDto): Observable<any> {
//   // Only create FormData and append values
//   const formData = new FormData();
//   formData.append('Id', user.id);               // required
//   formData.append('IsActive', 'true');         // approve the user
//   if (user.fullName) formData.append('FullName', user.fullName);
//   if (user.email) formData.append('Email', user.email);
//   if (user.contactNumber) formData.append('ContactNumber', user.contactNumber);
//   if (user.username) formData.append('Username', user.username);
//   if (user.password) formData.append('Password', user.password);
//   if (user.roleName) formData.append('RoleName', user.roleName);
//   if (user.photoPath) formData.append('Photo', user.photoPath);

//   return this.updateUser(formData); // ✅ now it is FormData
// }

changePassword(dto: ChangePasswordDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/ChangePassword`, dto);
  }
  }

