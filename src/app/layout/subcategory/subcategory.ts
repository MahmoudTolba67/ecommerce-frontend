import { Component } from '@angular/core';
import { Environment } from '../../../environment/envirnoments';
import { ISubCategory } from '../../core/models/subcategorymodel';
import { Subcategoryservice } from '../../core/services/subcategoryservice';

@Component({
  selector: 'app-subcategory',
  imports: [],
  templateUrl: './subcategory.html',
  styleUrl: './subcategory.css',
})
export class Subcategory {
    subcategorys!:ISubCategory[];
    staticURL=Environment.staticFilesURL
    constructor(private _subcategoryservice:Subcategoryservice){}
      ngOnInit(): void {
       this._subcategoryservice.getSubCategorys().subscribe(
        {
         next:res=>{
         this.subcategorys = res.data 
          
         }
        }
       )
    
      }

}
