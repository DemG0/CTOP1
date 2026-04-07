import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-carrito-compra',
  standalone: false,
  templateUrl: './carrito-compra.html',
  styleUrl: './carrito-compra.scss'
})
export class CarritoCompra {
  @Input() carrito: any[] = [];
  @Output() removeFromCart = new EventEmitter<any>();

  public show: boolean = true;

  get totalCompra() {
    return this.carrito.reduce((sum, item) => sum + item.precio, 0);
  }
}
