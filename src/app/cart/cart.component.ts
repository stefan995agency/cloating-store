import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {CartService} from '../services/cart.service';

@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  constructor(public cartService: CartService) {}

  close(){
    console.log('cart closed');
    this.cartService.closeCart();
  }
  checkout(){
    this.cartService.saveCart(1).subscribe(()=> {
      alert('vasa korpa je sacuvana!');
      this.close();
    })
  }
}
