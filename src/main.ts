import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

// --- 1. Import icons from ionicons ---
import { addIcons } from 'ionicons';
import {
  homeOutline,
  personOutline,
  readerOutline,
  callOutline
} from 'ionicons/icons';

// --- 2. Register icons globally ---
addIcons({
  'home-outline': homeOutline,
  'person-outline': personOutline,
  'heart-outline': readerOutline,
  'search-outline': callOutline
});

// --- 3. Bootstrap your app ---
bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
  ],
});
