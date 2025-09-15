import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [

    {
        path: '',
        loadComponent:() => 
            import('./layouts/auth-layout/auth-layout').then(
                (m) => m.AuthLayout),
                children: [
                    {
                        path: '',
                        redirectTo: 'login',
                        pathMatch: 'full'
                    },
                    {
                        path: 'login',
                        loadComponent: () => 
                            import('./pages/login/login').then(
                                m => m.Login),
                    },
                    {
                        path: 'register',
                        loadComponent: () => 
                            import('./pages/register/register').then(
                                m => m.Register),
                    }
                ]
    },
    {
        path:"user",
        loadComponent:() => 
            import('./layouts/user-layout/user-layout').then(
                m => m.UserLayout
            ),
        canActivate: [authGuard],
    },
];
