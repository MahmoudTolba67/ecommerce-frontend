import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IUser, IUserRes } from '../models/usermodel';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  
    constructor(private _http:HttpClient){}
  apiURL='http://localhost:3000/user'
   
  //   getusers():Observable<IUser>{
  //   return this._http.get<IUserRes>(this.apiURL)
  // }

  // addAdmin(user:FormData){
  //   return this._http.post<IUser>(this.apiURL,user);
  // }
  addUser(user:IUser){
       console.log(user);
    
    return this._http.post<IUserRes>(this.apiURL,user);
  }
}
