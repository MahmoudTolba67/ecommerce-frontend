import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { Subcategoryservice } from '../../core/services/subcategoryservice';


@Component({
  selector: 'app-subcategory',
  imports: [ReactiveFormsModule],
  templateUrl: './subcategory.html',
  styleUrl: './subcategory.css',
})
export class Subcategory {

      constructor(private _subcategoryservice:Subcategoryservice){}
    ngOnInit(): void {
      
    }
  myForm:FormGroup = new FormGroup({
    name: new FormControl(''),
    desc: new FormControl(''),
    category: new FormControl(''),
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
      let subCategoryData = new FormData();
      subCategoryData.append('name',this.myForm.get('name')?.value);
      subCategoryData.append('desc',this.myForm.get('desc')?.value);
      subCategoryData.append('img',this.myForm.get('img')?.value);
      subCategoryData.append('category',this.myForm.get('category')?.value);
     
      this._subcategoryservice.addsubcategory(subCategoryData).subscribe(data=>{
      console.log(data);
    
  })
    }
}
