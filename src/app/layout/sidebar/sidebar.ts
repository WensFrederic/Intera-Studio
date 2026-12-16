import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuOptions{
  icon:string ,
  label:string,
  route:string 
}

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-sidebar',
  templateUrl: './sidebar.html',
})
export class Sidebar {

 menuopcion:MenuOptions[] =[
  {
    icon:'fa-solid fa-user-gear',
    label:'Clientes',
    route:'/main-components/clientes'
  },

  {
    icon:'fa-solid fa-folder-open',
    label:'Proyectos',
    route:'main-components/proyectos'
  },

  {
    icon:'fa-solid fa-file-invoice-dollar',
    label:'Presupuestos',
    route:'/main-components/presupuestos'
  },

   {
    icon:'fa-solid fa-boxes-stacked',
    label:'Materiales',
    route:'/main-components/materiales'
  },

  {
    icon:'fa-solid fa-users',
    label:'Usuarios',
    route:'/main-components/usuarios'
  },
 
 










 ]
















}
