export interface IProduct{
name:string
desc:string
imgUrl:string
price:number
category:string
subcategory:string
slug:string
}
export interface IProductsRes{
message:string
data:IProduct[]
}
