import { Routes } from '@angular/router';
// import { Home } from './home/home'; // for eager loading
// import { About } from './about/about'; // for eager loading
// import { Admin } from './admin/admin'; // for eager loading

export const routes: Routes = [
    // {path: '',redirectTo: 'home', pathMatch: 'full'},
    // {path: 'home', component: Home},//eager loading
    // {path: 'about', component: About},//eager loading
    // {path: 'admin', component: Admin},//eager loading
    {
        path: '',loadComponent: () => import('./home/home').then(m => m.Home) //lazy loading
    },
    {
        path: 'about',loadComponent: () => import('./about/about').then(m => m.About) //lazy loading
    },
    {
        path: 'admin',loadComponent: () => import('./admin/admin').then(m => m.Admin) //lazy loading
    }
];
