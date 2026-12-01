import { Routes } from '@angular/router';
import { Display } from './components/display/display';
import { Detail } from './components/detail/detail';
import { Login } from './components/login/login';
import { Signup } from './components/signup/signup';

export const routes: Routes = [
    {
        path: '',
        component: Display,
        title: 'Open roles · Workwise'
    },
    {
        path: 'detail',
        component: Detail,
        title: 'Role · Workwise'
    },
    {
        path: 'login',
        component: Login,
        title: 'Log in · Workwise'
    },
    {
        path: 'signup',
        component: Signup,
        title: 'Create an account · Workwise'
    },
];