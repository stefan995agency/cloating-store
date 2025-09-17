import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { CategoryBarComponent } from '../category-bar/category-bar.component';
import { BannerComponent } from '../banner/banner.component';
import { PolicyComponent } from '../policy/policy.component';
import { FooterComponent } from '../footer/footer.component';
@Component({
  selector: 'app-app-layout',
  imports: [
    CommonModule,
    RouterOutlet,
    HeaderComponent,
    CategoryBarComponent,
    BannerComponent,
    PolicyComponent,
    FooterComponent
  ],
  templateUrl: './app-layout.component.html',
  styleUrl: './app-layout.component.css'
})
export class AppLayoutComponent {

}
