import { Component, OnInit } from '@angular/core';
import { IProduct } from '../../core/models/productmodel';
import { Environment } from '../../../environment/envirnoments';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/productservice';

@Component({
  selector: 'app-subcategoryofproducts',
  imports: [],
  templateUrl: './subcategoryofproducts.html',
  styleUrl: './subcategoryofproducts.css',
})
export class Subcategoryofproducts implements OnInit{
  prducts!:IProduct[]
      staticURL=Environment.staticFilesURL
  constructor(private _activeRoute:ActivatedRoute,private _productService:ProductService){}
  ngOnInit(): void {

this._activeRoute.paramMap.subscribe(params=>{
 const myId = params.get('id')
console.log(myId);

  if(myId){

    this._productService.getProductsForSubCategory(myId).subscribe(res=>{
    this.prducts=res.data
    console.log(this.prducts);
    

   })

  
  }
})




  }

}

