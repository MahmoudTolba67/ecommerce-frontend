import { Component } from '@angular/core';
import { Categoryservice } from '../../core/services/categoryservice';
import { Environment } from '../../../environment/envirnoments';
import { ICategory } from '../../core/models/categorymodel';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-category',
  imports: [RouterLink],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category {
  categorys!:ICategory[];
  staticURL=Environment.staticFilesURL
  constructor(private _categoryservice:Categoryservice){}
    ngOnInit(): void {
     this._categoryservice.getCategorys().subscribe(
      {
       next:res=>{
       this.categorys = res.data 
       console.log(this.categorys)
        
       }
      })
    }

     

}
