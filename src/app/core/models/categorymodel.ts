import { ISubCategory } from "./subcategorymodel"

export interface ICategory{
    _id?:string,
name:string
desc:string
imgUrl:string
isDeleted:Boolean
subCategories:ISubCategory[]
}

export interface ICategoryRes{
message:string
data:ICategory[]
}