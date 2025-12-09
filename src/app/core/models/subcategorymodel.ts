export interface ISubCategory{
    _id?:string
name:string
desc:string
imgUrl:string
category:string
}
export interface ISubCategoryRes{
message:string
data:ISubCategory[]
}

