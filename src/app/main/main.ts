import { Component } from '@angular/core';
import { TiendaService } from '../tienda.service';

@Component({
  selector: 'app-main',
  standalone: false,
  templateUrl: './main.html',
  styleUrl: './main.scss'
})
export class Main {

  constructor(private tiendaService: TiendaService) { }

  get productos() {
    return this.tiendaService.getProductos();
  }

  get carrito() {
    return this.tiendaService.getCarrito();
  }

  onAddToCart(producto: any) {
    this.tiendaService.addToCart(producto);
  }

  onRemoveFromCart(producto: any) {
    this.tiendaService.removeFromCart(producto);
  }

}
