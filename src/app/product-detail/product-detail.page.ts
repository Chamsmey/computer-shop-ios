import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonIcon, IonBackButton, IonButtons } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { LoadingController, ToastController } from '@ionic/angular';
import { Cart } from '../cart';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.page.html',
  styleUrls: ['./product-detail.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonIcon, IonBackButton, IonButtons, CommonModule, FormsModule]
})
export class ProductDetailPage implements OnInit {

  product: any;
  quantity: number = 1;

  constructor(private router: Router, private loadingCtrl: LoadingController, private toastCtrl: ToastController, private cart: Cart) { }

  ngOnInit() {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras?.state) {
      this.product = navigation.extras.state['product'];
    }
  }

  async addToCart() {
    const loading = await this.loadingCtrl.create({
      message: 'Adding to cart...',
      duration: 2000
    });
    await loading.present();

    // Simulate API call
    setTimeout(async () => {
      this.cart.addToCart(this.product, this.quantity);
      await loading.dismiss();
      const toast = await this.toastCtrl.create({
        message: 'Product added to cart successfully!',
        duration: 2000,
        color: 'success'
      });
      await toast.present();
    }, 2000);
  }

  increaseQuantity() {
    this.quantity++;
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }
}
