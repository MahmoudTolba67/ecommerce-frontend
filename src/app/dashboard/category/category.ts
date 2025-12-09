import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Categoryservice } from '../../core/services/categoryservice';

@Component({
  selector: 'app-category',
  imports: [ReactiveFormsModule],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category {

    constructor(private _categoryservice:Categoryservice){}
  ngOnInit(): void {
    
  }
myForm:FormGroup = new FormGroup({
  name: new FormControl(''),
  desc: new FormControl(''),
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
    productData.append('img',this.myForm.get('img')?.value);
    this._categoryservice.addcategory(productData).subscribe(data=>{
  
})
  }


  
}
