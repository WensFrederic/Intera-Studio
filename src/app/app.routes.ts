import { Routes } from '@angular/router';

export const routes: Routes = [

     {
        path:'main-components',
        loadComponent:() =>import('./layout/main-layout/main-layout'),

      
      children:[
        {
           path:'',
           redirectTo:'dashboard',
           pathMatch:'full'
        },

        {
          path:'dashboard',
          loadComponent:()=>import('./features/dashboard/dashboard')
        },

        {
          path:'clientes',
          loadComponent:()=>import('./features/clientes/clientes')
        },

        {
          path:'materiales',
          loadComponent:()=>import('./features/materiales/materiales')
        },
         
         {
          path:'usuarios',
          loadComponent:()=>import('./features/usuarios/usuarios')
        },

        {
          path:'presupuestos',
          loadComponent:()=>import('./features/presupuestos/presupuestos')
        },

        {
          path:'actividades',
          loadComponent:()=>import('./features/actividades/actividades')
        },

        {
          path:'materiales',
          loadComponent:()=>import('./features/materiales/materiales')
        },

       {
          path:'proyectos',
          loadComponent:()=>import('./features/proyectos/proyectos')
        },

    ],

      

     } ,
     
      {
        path:'**',
        redirectTo:'/login'
      },

      {
       path:'login',
       loadComponent:()=>import('./features/auth/login/login')
      }


   
   
    
];
