import { Routes } from '@angular/router';
import { Login } from './dashboard/login/login';
import { Product } from './dashboard/product/product';
import { Category as CategoryDashboard } from './dashboard/category/category';
import { Category as Categorylayout } from './layout/category/category';
import { Subcategory as Subcategorydashboard} from './dashboard/subcategory/subcategory';
import { Subcategory as Subcategorylayout} from './layout/subcategory/subcategory';
import { Layout } from './layout/layout';
import { Dashboard } from './dashboard/dashboard';
import { Home as Homedashboard } from './dashboard/home/home';
import { Home as Homelayout } from './layout/home/home';
import { Notfound } from './notfound/notfound';
import { AddAdmin } from './dashboard/addadmin/addadmin';
import { Registration } from './layout/registration/registration';
import { Catofproduct } from './layout/catofproduct/catofproduct';
import { Catofsubcategory } from './layout/catofsubcategory/catofsubcategory';
import { Subcategoryofproducts } from './layout/subcategoryofproducts/subcategoryofproducts';


export const routes: Routes = [
        {path:"" ,component: Layout , children:[
            {path:"", redirectTo:"home",pathMatch:"full"},

            {path:"allcategory" , component:Homelayout },
            {path:"category" , component:Categorylayout},
            {path:"subcategory" , component:Subcategorylayout},
            {path:"home" , component:Homelayout },
            {path:"subcategoryofcat/:id" , component:Catofsubcategory },
            {path:"productsofsubcatategory/:id" , component:Subcategoryofproducts },
            {path:"catofproduct" , component:Catofproduct },
            {path:"registration" , component:Registration},
            
        ]},
        {path:"dashboard" ,component: Dashboard , children:[
        {path:"", redirectTo:"dashboard",pathMatch:"full"},
        {path:"home" , component:Homedashboard},
        {path:"addAdmin" , component:AddAdmin},
        {path:"product" , component:Product},
        {path:"category" , component:CategoryDashboard},
        {path:"subcategory" , component:Subcategorydashboard},
    ]},
    {path:"login" , component:Login},
    {path:"**" ,component:Notfound }
];
