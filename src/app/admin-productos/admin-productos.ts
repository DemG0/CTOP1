import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TiendaService } from '../tienda.service';

@Component({
  selector: 'app-admin-productos',
  standalone: false,
  templateUrl: './admin-productos.html',
  styleUrl: './admin-productos.scss'
})
export class AdminProductos {
  form: FormGroup;

  constructor(private fb: FormBuilder, private tiendaService: TiendaService) {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      precio: [null, [Validators.required, Validators.min(0.01)]],
      stock: [null, [Validators.required, Validators.min(0)]]
    });
  }

  get productos() {
    return this.tiendaService.getProductos();
  }

  onSubmit() {
    if (this.form.valid) {
      this.tiendaService.addProducto(this.form.value);
      this.form.reset();
    } else {
      this.form.markAllAsTouched();
    }
  }

  deleteProducto(id: number) {
    this.tiendaService.removeProducto(id);
  }
}
