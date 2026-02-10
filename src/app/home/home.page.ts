import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonButtons,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonButtons,
    IonIcon,
    IonGrid,
    IonRow,
    IonCol
  ],
})
export class HomePage implements OnInit, OnDestroy {
  constructor(private router: Router) {}

  currentSlide = 0;
  slideInterval: any;
  selectedCategory = 'Laptop';

  categories = [
    { name: 'Laptop', icon: 'laptop-outline', active: true },
    { name: 'Desktop', icon: 'desktop-outline', active: false },
    { name: 'Gadgets', icon: 'headset-outline', active: false },
    { name: 'Phones', icon: 'phone-portrait-outline', active: false }
  ];

  slides = [
    '../../assets/mages/slideshow1.jpg',
    '../../assets/mages/slide2.png',
    '../../assets/mages/slide3.jpg',
    '../../assets/mages/slide4.png',
    '../../assets/mages/slide5.png',
    '../../assets/mages/slide6.png',
    '../../assets/mages/slide7.png',
    '../../assets/mages/slide8.png',
  ];

  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    clearInterval(this.slideInterval);
  }

  startAutoSlide() {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 3000); // change slide every 3 seconds
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  viewProduct(product: any) {
    this.router.navigate(['/product-detail'], { state: { product } });
  }

  selectCategory(categoryName: string) {
    this.selectedCategory = categoryName;
    this.categories.forEach(cat => cat.active = cat.name === categoryName);
  }

  allProducts = [
    {
      name: 'Dell 16 Plus Laptop"',
      price: 499.00,
      oldPrice: 2799.00,
      image: '../../assets/mages/laptop1.png',
      category: 'Laptop'
    },
    {
      name: 'Dell 16 Plus Laptop',
      price: 129.00,
      oldPrice: 1499.00,
      image: '../../assets/mages/laptop2.png',
      category: 'Laptop'
    },
    {
      name: 'Dell 15 Laptop',
      price: 699.99,
      oldPrice: 2199.00,
      image: '../../assets/mages/laptop3.png',
      category: 'Laptop'
    },
    {
      name: 'Dell 14 Laptop',
      price: 999.00,
      oldPrice: 2199.00,
      image: '../../assets/mages/laptop4.png',
      category: 'Laptop'
    },
    {
      name: 'Dell XPS 16 Laptop',
      price: 899.00,
      oldPrice: 2199.00,
      image: '../../assets/mages/laptop5.png',
      category: 'Laptop'
    },

    {
      name: 'Dell 14 Plus Laptop',
      price: 749.99,
      oldPrice: 1199.00,
      image: '../../assets/mages/laptop6.png',
      category: 'Laptop'
    },
    {
      name: 'Dell OptiPlex 7060 Micro Setup Dell OptiPlex Desktop',
      price: 989.00,
      oldPrice: 1199.00,
      image: '../../assets/mages/desktop4.jpg',
      category: 'Desktop'
    },
    {
      name: 'New Desktop Computer Dell 4GB Intel Core I7 HDD',
      price: 1299.00,
      oldPrice: 1199.00,
      image: '../../assets/mages/desktop3.webp',
      category: 'Desktop'
    },
    {
      name: 'Dell Inspiron Desktop 3030 Core i5 14th Gen',
      price: 990.00,
      oldPrice: 1199.00,
      image: '../../assets/mages/desktop2.jpg',
      category: 'Desktop'
    },
    {
      name: 'DELL Optiplex 7040 Desktop Computer PC',
      price: 999.00,
      oldPrice: 1199.00,
      image: '../../assets/mages/desktop1.jpg',
      category: 'Desktop'
    },
    {
      name: 'Wireless Headphones',
      price: 199.00,
      oldPrice: 249.00,
      image: '../../assets/mages/61Rah.jpg',
      category: 'Gadgets'
    },
    {
      name: 'Smart Watch',
      price: 299.00,
      oldPrice: 349.00,
      image: '../../assets/mages/smartwatch.jpg',
      category: 'Gadgets'
    },
    {
      name: 'iPhone 15 Pro',
      price: 999.00,
      oldPrice: 1099.00,
      image: '../../assets/mages/iphone-15-pro.jpg',
      category: 'Phones'
    },
    {
      name: 'Samsung Galaxy S24',
      price: 799.00,
      oldPrice: 899.00,
      image: '../../assets/mages/sumsong.jpg',
      category: 'Phones'
    }
  ];

  get products() {
    return this.allProducts.filter(product => product.category === this.selectedCategory);
  }
}
