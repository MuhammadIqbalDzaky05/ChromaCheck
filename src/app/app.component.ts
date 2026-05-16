import { Component, QueryList, ViewChildren } from '@angular/core';
import { IonRouterOutlet, Platform } from '@ionic/angular';
import { App } from '@capacitor/app';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  // Kita butuh ini untuk mengecek apakah bisa kembali ke halaman sebelumnya
  @ViewChildren(IonRouterOutlet) routerOutlets!: QueryList<IonRouterOutlet>;

  constructor(
    private platform: Platform,
    private router: Router
  ) {
    this.initializeApp();
  }

  initializeApp() {
    this.platform.ready().then(() => {
      this.setupBackButton();
    });
  }

  setupBackButton() {
    // Mendengarkan tombol back fisik Android
    App.addListener('backButton', ({ canGoBack }) => {
      this.routerOutlets.forEach((outlet: IonRouterOutlet) => {
        if (outlet && outlet.canGoBack()) {
          // Jika ada riwayat halaman (misal dari History ke Home), maka kembali
          outlet.pop();
        } else if (this.router.url === '/home') {
          // Jika sudah di Home dan tekan back lagi, aplikasi tertutup
          App.exitApp();
        }
      });
    });
  }
}