import { Routes } from '@angular/router';
import { NavbarComponent } from './navbar-component/navbar-component';
import { RegisterUser } from './User-Data/register-user/register-user';
import { ViewAllUser } from './User-Data/register-user/view-all-user/view-all-user';

export const routes: Routes = [
    {path:'',component:NavbarComponent},
    {path:'registerUser',component:RegisterUser},
    {path:'showUser',component:ViewAllUser}
];
