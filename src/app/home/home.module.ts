import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular'; // Ini yang menyediakan ion-button dll
import { FormsModule } from '@angular/forms';
import { HomePage } from './home.page';
import { HomePageRoutingModule } from './home-routing.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule, // Memastikan komponen Ionic bisa dipakai di HTML
    HomePageRoutingModule
  ],
  declarations: [HomePage] // HomePage WAJIB ada di sini karena bukan standalone
})
export class HomePageModule {}