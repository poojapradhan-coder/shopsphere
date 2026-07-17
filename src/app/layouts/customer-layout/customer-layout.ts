import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './footer/footer';
import { HeaderComponent } from './header/header';

@Component({
  selector: 'app-customer-layout',
  imports: [FooterComponent, HeaderComponent, RouterOutlet],
  templateUrl: './customer-layout.html',
})
export class CustomerLayoutComponent {}
