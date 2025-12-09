import { Injectable } from '@angular/core';
import { IProduct, IProductsRes } from '../models/productmodel';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class ProductService {


constructor(private _http:HttpClient){}
apiURL='http://localhost:3000/product/'

getProducts():Observable<IProductsRes>{
return this._http.get<IProductsRes>(this.apiURL)

}
getProductsForSubCategory(id:String):Observable<IProductsRes>{
return this._http.get<IProductsRes>(this.apiURL+'subcategory/'+id)

}
addProduct(productData:FormData){

  return this._http.post<IProductsRes>(this.apiURL,productData);
}

}





