import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AddEmployee } from './add-employee/add-employee';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'add-employee', component: AddEmployee },
];
