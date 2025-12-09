import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subcategoryservice } from '../../core/services/subcategoryservice';
import { ISubCategory } from '../../core/models/subcategorymodel';
import { Environment } from '../../../environment/envirnoments';

@Component({
  selector: 'app-catofsubcategory',
  imports: [RouterLink],
  templateUrl: './catofsubcategory.html',
  styleUrl: './catofsubcategory.css',
})
export class Catofsubcategory implements OnInit{
  subCategories!:ISubCategory[]
      staticURL=Environment.staticFilesURL
  constructor(private _activeRoute:ActivatedRoute,private _subcategoryservice:Subcategoryservice){}
  ngOnInit(): void {

this._activeRoute.paramMap.subscribe(params=>{
 const myId = params.get('id')
console.log(myId);

  if(myId){

    this._subcategoryservice.getSubCategorysForCategory(myId).subscribe(res=>{
    this.subCategories=res.data
    console.log(this.subCategories);
    

   })

  
  }
})




  }

}
