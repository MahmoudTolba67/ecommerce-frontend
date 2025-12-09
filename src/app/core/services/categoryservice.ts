import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ICategory, ICategoryRes } from '../models/categorymodel';

@Injectable({
  providedIn: 'root',
})
export class Categoryservice {
  constructor(private _http:HttpClient){}
  apiURL='http://localhost:3000/category'
   
  
  getCategorys():Observable<ICategoryRes>{
  return this._http.get<ICategoryRes>(this.apiURL)
  
  
  }

  addcategory(categoryData:FormData){
    console.log('servic',categoryData , this.apiURL);
    
    return this._http.post<ICategory>(this.apiURL,categoryData);
  }
  
}
