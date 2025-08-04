import { Component, signal } from '@angular/core';
import { Products } from './Product';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('crud');
    cart: Products[] = [];

    agregarAlCarrito(product: Products) {
      this.cart.push(product);
    }

    eliminarDelCarrito(id: number) {
      this.cart = this.cart.filter(p => p.id !== id);
    }

    products: Products[]=[
    {
      id: 1,
      name: "producto 1",
      category: "category 1",
      price: 150
    },
    {
      id: 2,
      name: "producto 2",
      category: "category 2",
      price: 200
    },
    {
      id: 3,
      name: "producto 3",
      category: "category 1",
      price: 175
    },
    {
      id: 4,
      name: "producto 4",
      category: "category4",
      price: 324
    },
    {
      id: 5,
      name: "producto 5",
      category: "category5",
      price: 540
    },
    {
      id: 5,
      name: "producto 6",
      category: "category5",
      price: 540
    },
    {
      id: 5,
      name: "producto 7",
      category: "category5",
      price: 167
    },
    {
      id: 5,
      name: "producto 8",
      category: "category5",
      price: 310
    }
  ]
}

