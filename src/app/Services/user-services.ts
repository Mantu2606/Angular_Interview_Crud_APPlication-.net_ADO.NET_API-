import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Habit, User,OfficeLocation, UserView } from '../User-Model';

@Injectable({
  providedIn: 'root'
})
export class UserServices {
private apiUrl =  'https://localhost:7230/api/User' ; 
constructor(private http:HttpClient) {}

insertUser(user:User):Observable<User>{
  return this.http.post<User>(`${this.apiUrl}/Insert`,user);
}
updateUser(user:User):Observable<User>{
  return this.http.put<User>(`${this.apiUrl}/Update`,user);
}
getAllUsers():Observable<UserView[]>{
  return this.http.get<UserView[]>(`${this.apiUrl}/GetAll`);
}
getUserById(id:number):Observable<User>{
  return this.http.get<User>(`${this.apiUrl}/GetById/${id}`);
}
deleteUser(id:number):Observable<void>{
  return this.http.delete<void>(`${this.apiUrl}/Delete/${id}`);
}
uploadPhoto(file:File):Observable<any>{
  const formData = new FormData() ;
  formData.append('file',file) ;
  return this.http.post<any>(`${this.apiUrl}/UploadPhoto`,formData);  
}

getAllLocation():Observable<OfficeLocation[]>{
  return this.http.get<OfficeLocation[]>(`${this.apiUrl}/Location`);  
}
getAllHabit():Observable<Habit[]>{
  return this.http.get<Habit[]>(`${this.apiUrl}/Habbits`);
}

}


