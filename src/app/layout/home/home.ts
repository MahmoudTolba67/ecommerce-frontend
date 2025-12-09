import { Component } from '@angular/core';
import { IProduct } from '../../core/models/productmodel';
import { ProductService } from '../../core/services/productservice';
import { Environment } from '../../../environment/envirnoments';
import { Category } from '../category/category';

@Component({
  selector: 'app-home',
  imports: [Category],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
products!:IProduct[];
staticURL=Environment.staticFilesURL
constructor(private _productService:ProductService){}
  ngOnInit(): void {
   this._productService.getProducts().subscribe(
    {
     next:res=>{
     this.products = res.data  
      console.log(this.products);
      
     }

    }
   )

  }
}
