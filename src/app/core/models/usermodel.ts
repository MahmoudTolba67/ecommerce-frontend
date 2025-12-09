export interface IUser{
    name:string;
    phone:string;
    password:string;
    email:string;
    address:string;
}
export interface IUserRes{
message:string
data:IUser[]
}
