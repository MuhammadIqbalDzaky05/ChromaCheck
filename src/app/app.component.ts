import { Component, QueryList, ViewChildren, OnInit } from '@angular/core'; 
import { IonRouterOutlet, Platform } from '@ionic/angular';
import { App } from '@capacitor/app';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit { 
  
  // Ambil referensi router outlet dari template HTML
  @ViewChildren(IonRouterOutlet) routerOutlets!: QueryList<IonRouterOutlet>;

  constructor(
    private platform: Platform,
    private router: Router
  ) {
    this.initializeApp();
  }

  initializeApp() {
    this.platform.ready().then(() => {
      console.log('Platform siap!');
    });
  }

  ngOnInit() {
    this.platform.ready().then(() => {
      this.setupBackButton();
    });
  }

  setupBackButton() {
    // Mendengarkan interaksi tombol back fisik Android
    App.addListener('backButton', () => {
      let backButtonHandled = false;

      // PENGAMAN 1: Pastikan routerOutlets tidak null/undefined sebelum melakukan perulangan (Anti-Crash Robot Google)
      if (this.routerOutlets && this.routerOutlets.length > 0) {
        this.routerOutlets.forEach((outlet: IonRouterOutlet) => {
          if (outlet && outlet.canGoBack()) {
            // Jika ada riwayat halaman, kembali ke halaman sebelumnya
            outlet.pop();
            backButtonHandled = true;
          }
        });
      }

      // PENGAMAN 2: Cek rute halaman utama secara fleksibel (Akomodasi rute '/' atau '/home')
      const currentUrl = this.router.url;
      if (!backButtonHandled && (currentUrl === '/home' || currentUrl === '/')) {
        console.log('Aplikasi ditutup dengan aman melalui tombol back fisik.');
        App.exitApp();
      }
    });
  }
}