import { Routes } from '@angular/router';
import { FacultyProfileComponent } from './pages/faculty-profile/faculty-profile.component';

export const routes: Routes = [

  {
    path:'',
    redirectTo:'login',
    pathMatch:'full'
  },

  {
    path:'login',
    loadComponent:()=>import('./pages/login/login.component')
      .then(m=>m.LoginComponent)
  },

  {
    path:'home',
    loadComponent:()=>import('./pages/home/home.component')
      .then(m=>m.HomeComponent)
  },

  {
    path:'faculty-detail/:name',
    loadComponent:()=>import('./pages/faculty-detail(student)/faculty-detail.component')
      .then(m=>m.FacultyDetailComponent)
  },

  { path: 'evaluation/:name', loadComponent: () =>
      import('./pages/evaluation-form/evaluation-form.component')
      .then(m => m.EvaluationFormComponent)
  },

  {
  path:'admin-login',
  loadComponent: () =>
    import('./pages/admin-login/admin-login.component')
    .then(m => m.AdminLoginComponent)
},

{
  path: 'admin-dashboard',
  loadComponent: () =>
    import('./pages/admin-dashboard/admin-dashboard.component')
      .then(m => m.AdminDashboardComponent)
},

{
 path:'faculty-login',
 loadComponent:()=>import('./pages/faculty-login/faculty-login.component')
 .then(m=>m.FacultyLoginComponent)
},

{
 path:'faculty-dashboard',
 loadComponent:()=>import('./pages/faculty-dashboard/faculty-dashboard.component')
 .then(m=>m.FacultyDashboardComponent)
},

{
 path:'research-form',
 loadComponent:()=>import('./pages/research-form/research-form.component')
 .then(m=>m.ResearchFormComponent)
},

{
 path:'awards-form',
 loadComponent:()=>import('./pages/awards-form/awards-form.component')
 .then(m=>m.AwardsFormComponent)
},

{
 path:'books-form',
 loadComponent:()=>import('./pages/books-form/books-form.component')
 .then(m=>m.BooksFormComponent)
},

{
 path:'faculty-profile',
 component:FacultyProfileComponent,
 runGuardsAndResolvers:'always'
}


];
