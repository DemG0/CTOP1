import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Menu } from './menu/menu';
import { Main } from './main/main';
import { AdminProductos } from './admin-productos/admin-productos';
import { CarritoCompra } from './main/carrito-compra/carrito-compra';
import { ListadoProductos } from './main/listado-productos/listado-productos';

@NgModule({
  declarations: [
    App,
    Menu,
    Main,
    AdminProductos,
    CarritoCompra,
    ListadoProductos,
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection()
  ],
  bootstrap: [App]
})
export class AppModule { }
