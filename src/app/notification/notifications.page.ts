import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // <--- IMPORT THIS
import { 
  IonHeader, IonContent, IonIcon, IonButtons, 
  IonButton, IonTitle, IonToolbar 
} from "@ionic/angular/standalone";

@Component({
  selector: 'app-notifications',
  templateUrl: 'notifications.page.html',
  styleUrls: ['notifications.page.scss'],
  standalone: true,
  // Add CommonModule here to unlock *ngFor, *ngIf, and [ngClass]
  imports: [
    CommonModule, 
    IonToolbar, IonTitle, IonButton, IonButtons, IonIcon, IonContent, IonHeader
  ],
})
export class NotificationsPage {

  notifications = [
    {
      title: 'Today',
      items: [
        {
          id: 1,
          type: 'order',
          title: 'Order Confirmed',
          desc: 'Order #2910 has been placed successfully.',
          time: '10:00 AM',
          read: false, 
          icon: 'bag-check', // Changed to e-commerce icon
          color: 'success'
        },
        {
          id: 2,
          type: 'promo',
          title: 'Flash Sale Alert!',
          desc: 'Grab 50% off on Headphones. Ends in 2 hours.',
          time: '09:30 AM',
          read: false,
          icon: 'pricetag',
          color: 'primary'
        }
      ]
    },
    {
      title: 'Yesterday',
      items: [
        {
          id: 3,
          type: 'security',
          title: 'Login Attempt',
          desc: 'We detected a login from a new device.',
          time: 'Yesterday',
          read: true,
          icon: 'shield-checkmark',
          color: 'warning'
        },
        {
          id: 4,
          type: 'shipped',
          title: 'Order Shipped',
          desc: 'Your MacBook Pro is out for delivery.',
          time: 'Yesterday',
          read: true,
          icon: 'rocket',
          color: 'tertiary'
        }
      ]
    }
  ];

  constructor() {}
}