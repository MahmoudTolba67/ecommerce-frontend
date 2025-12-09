import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ISubCategory, ISubCategoryRes } from '../models/subcategorymodel';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Subcategoryservice {
  constructor(private _http:HttpClient){}
  apiURL='http://localhost:3000/subcategory/category/'
   
    getSubCategorys():Observable<ISubCategoryRes>{
    return this._http.get<ISubCategoryRes>(this.apiURL)
    
  }
  addsubcategory(subCategoryData:FormData):Observable<ISubCategoryRes>{
     for (const value of subCategoryData.values()) {
  console.log(value);
}
    
    return this._http.post<ISubCategoryRes>(this.apiURL,subCategoryData);
  }
    getSubCategorysForCategory(id:string):Observable<ISubCategoryRes>{
    return this._http.get<ISubCategoryRes>(this.apiURL+id)
    
  }
}
