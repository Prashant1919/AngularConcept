import { Routes } from '@angular/router';
import { Login } from './component/login/login';
import { ExpenseList } from './component/expense-list/expense-list';
import { authGuard } from './services/authguard';
import { Expenseform } from './component/expenseform/expenseform';

export const routes: Routes = [{path:'',redirectTo:'login',pathMatch: 'full'},
    {path:'login',component:Login},
    {path:'expense',component:ExpenseList,canActivate:[authGuard]},
    {path:'expenseform',component:Expenseform}
];
