import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSearchbar,
  IonChip,
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-explore',
  templateUrl: 'explore.page.html',
  styleUrls: ['explore.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSearchbar,
    IonChip,
    IonGrid,
    IonRow,
    IonCol
  ],
})
export class ExplorePage {

  filters = [
    { name: 'All', active: true },
    { name: 'PC', active: false },
    { name: 'Laptop', active: false },
    { name: 'Audio', active: false },
    { name: 'Case', active: false }
  ];

  products = [
    { name: 'Nike Air Zoom', price: 199, image: '../../assets/mages/ex1.png' },
    { name: 'Nike React', price: 249, image: '../../assets/mages/ex2.png' },
    { name: 'Adidas Run', price: 189, image: '../../assets/mages/ex3.png' },
    { name: 'Puma Sport', price: 159, image: '../../assets/mages/ex4.png' },
    { name: 'Puma Sport', price: 159, image: '../../assets/mages/ex5.png' },
    { name: 'Puma Sport', price: 159, image: '../../assets/mages/ex6.png' },
    { name: 'Puma Sport', price: 159, image: '../../assets/mages/ex7.png' },
    { name: 'Puma Sport', price: 159, image: '../../assets/mages/ex8.png' }
  ];

  selectFilter(selected: any) {
    this.filters.forEach(f => f.active = false);
    selected.active = true;
  }
}
