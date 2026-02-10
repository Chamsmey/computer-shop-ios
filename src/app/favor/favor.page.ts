import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
  IonIcon, IonButtons, IonBadge
} from '@ionic/angular/standalone';
import { Cart } from '../cart';
import { LoadingController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-favor',
  templateUrl: 'favor.page.html',
  styleUrls: ['favor.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButton, IonButtons, IonIcon, IonBadge
  ],
})
export class FavorPage {

  bookmarks = [
    {
      id: 1,
      name: 'Nike Air Max 270',
      category: 'Men\'s Shoes',
      price: 299.00,
      discountPrice: 249.00, // On Sale
      image: '../../assets/mages/product1.png',
      stock: true,
      variant: 'Color: White/Black • Size: 42'
    },
    {
      id: 2,
      name: 'Sony WH-1000XM4',
      category: 'Electronics',
      price: 349.00,
      discountPrice: null, // No discount
      image: '../../assets/mages/product3.png',
      stock: true,
      variant: 'Color: Midnight Blue'
    },
    {
      id: 3,
      name: 'MacBook Air M2',
      category: 'Laptops',
      price: 1199.00,
      discountPrice: null,
      image: '../../assets/mages/product2.png',
      stock: false, // Out of Stock
      variant: 'Chip: M2 • Ram: 16GB'
    }
  ];

  constructor(private cart: Cart, private loadingCtrl: LoadingController, private toastCtrl: ToastController) {}

  remove(item: any) {
    this.bookmarks = this.bookmarks.filter(b => b !== item);
  }

  async moveToCart(item: any) {
    const loading = await this.loadingCtrl.create({
      message: 'Adding to cart...',
      duration: 2000
    });
    await loading.present();

    // Simulate API call
    setTimeout(async () => {
      // Use discount price if available, otherwise regular price
      const price = item.discountPrice || item.price;
      const product = {
        name: item.name,
        price: price,
        oldPrice: item.discountPrice ? item.price : null,
        image: item.image,
        category: item.category
      };
      this.cart.addToCart(product, 1);
      await loading.dismiss();
      const toast = await this.toastCtrl.create({
        message: 'Product added to cart successfully!',
        duration: 2000,
        color: 'success'
      });
      await toast.present();
    }, 2000);
  }
}
