import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/productservice';
import { Category } from '../category/category';
import { Subcategory } from '../subcategory/subcategory';
import { IProduct } from '../../core/models/productmodel';

@Component({
  selector: 'app-product',
  imports: [ReactiveFormsModule],
  templateUrl: './product.html',
  styleUrls: ['./product.css'], 
})
export class Product implements OnInit {
  constructor(private _productService:ProductService){}
  ngOnInit(): void {
    
  }
myForm:FormGroup = new FormGroup({
  name: new FormControl(''),
  desc: new FormControl(''),
  price: new FormControl(''),
  category: new FormControl(''),
  subCategory: new FormControl(''),
  count: new FormControl(''),
  slug: new FormControl(''),
  img: new FormControl(null),

})

onFileChange(event:any){
  
  if(event.target.files.length > 0)
  {
    const file = event.target.files[0];
    this.myForm.patchValue({
      img:file
    })
  }
}

  onSubmit(){
    let productData = new FormData();
    productData.append('name',this.myForm.get('name')?.value);
    productData.append('desc',this.myForm.get('desc')?.value);
    productData.append('price',this.myForm.get('price')?.value);
    productData.append('category',this.myForm.get('category')?.value);
    productData.append('subCategory',this.myForm.get('subCategory')?.value);
    productData.append('slug',this.myForm.get('slug')?.value);
    productData.append('img',this.myForm.get('img')?.value);
     for (const value of productData.values()) {
  console.log(value);
}
    this._productService.addProduct(productData).subscribe(data=>{
    console.log(data);
  
})
  }
}
