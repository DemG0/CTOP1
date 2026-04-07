import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class TiendaService {

    productos = [
        { id: 1, nombre: 'Teclado mecánico', precio: 59.9, stock: 1 },
        { id: 2, nombre: 'Ratón óptico', precio: 19.5, stock: 2 },
        { id: 3, nombre: 'Monitor 24"', precio: 139, stock: 0 }
    ];

    carrito: any[] = [];

    constructor() { }

    getProductos() {
        return this.productos;
    }

    getCarrito() {
        return this.carrito;
    }

    addToCart(producto: any) {
        const productoEnCatalogo = this.productos.find(p => p.id === producto.id);
        if (productoEnCatalogo && productoEnCatalogo.stock > 0) {
            productoEnCatalogo.stock--;
            this.carrito.push({ ...producto });
        }
    }

    removeFromCart(producto: any) {

        const index = this.carrito.indexOf(producto);
        if (index > -1) {
            this.carrito.splice(index, 1);
            // Para devolver al stock, buscar por ID en el catálogo
            const productoEnCatalogo = this.productos.find(p => p.id === producto.id);
            if (productoEnCatalogo) {
                productoEnCatalogo.stock++;
            }
        }
    }

    addProducto(item: { nombre: string, precio: number, stock: number }) {
        const id = this.productos.length > 0 ? Math.max(...this.productos.map(p => p.id)) + 1 : 1;
        const nuevoProducto = { id, ...item };
        this.productos.push(nuevoProducto);
    }

    removeProducto(id: number) {
        const index = this.productos.findIndex(p => p.id === id);
        if (index > -1) {
            this.productos.splice(index, 1);
        }
    }
}
