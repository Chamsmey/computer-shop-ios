import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonButton, IonIcon, IonBackButton, IonButtons, IonCard, IonCardContent } from '@ionic/angular/standalone';
import { Cart, CartItem } from '../cart';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonButton, IonIcon, IonBackButton, IonButtons, IonCard, IonCardContent, CommonModule, FormsModule]
})
export class CartPage implements OnInit {

  cartItems: CartItem[] = [];
  totalPrice: number = 0;

  constructor(private cart: Cart) { }

  ngOnInit() {
    this.cart.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.totalPrice = this.cart.getTotalPrice();
    });
  }

  removeItem(productName: string) {
    this.cart.removeFromCart(productName);
  }

  updateQuantity(productName: string, quantity: number) {
    if (quantity > 0) {
      this.cart.updateQuantity(productName, quantity);
    } else {
      this.removeItem(productName);
    }
  }

  clearCart() {
    this.cart.clearCart();
  }
}
