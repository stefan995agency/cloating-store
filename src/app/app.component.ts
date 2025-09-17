import { Component } from '@angular/core';
import {Router, RouterOutlet} from '@angular/router';
import { HttpClientModule, withInterceptorsFromDi } from '@angular/common/http';
import {CartService} from './services/cart.service';
import { CommonModule } from '@angular/common';
import { CartComponent } from './cart/cart.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    HttpClientModule,
    CommonModule,
    CartComponent,
    ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})


export class AppComponent {
  title= 'my-front-end';
  showLayout= true;

  constructor(private router: Router, public cartService: CartService) {
    this.router.events.subscribe(() => {
      const currentRoute = this.router.routerState.snapshot.root.firstChild;
      this.showLayout = currentRoute?.data?.['layout'] !== 'none';
    });
  }
}
