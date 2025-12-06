import { Routes } from '@angular/router';
import { Login } from './login/login';
import { App } from './app';
import { Signup } from './signup/signup';
import { Dashboard } from './dashboard/dashboard';
import { Homepage } from './homepage/homepage';

export const routes: Routes = [
    {path:"",component:Homepage},
    {path:"dashboard",component:Dashboard},
    {path:"login",component:Login},
    {path:"signup",component:Signup},
];
