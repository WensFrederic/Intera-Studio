import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Footer } from '../footer/footer';
import { Sidebar } from '../sidebar/sidebar';
import { Header } from '../header/header';
import Dashboard from '../../features/dashboard/dashboard';

@Component({
  imports: [Header, Sidebar, Footer, RouterOutlet,],
  selector: 'app-main-layout',
  templateUrl: './main-layout.html',
})
export default class MainLayout {}
