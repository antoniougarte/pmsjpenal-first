import { Component, EventEmitter, Input, Output } from "@angular/core";
import { Products } from "../Product";

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductList {
  @Input() products: Products[] = [];

  @Output() agregarProducto = new EventEmitter<Products>();


  agregarAlCarrito(product: Products) {
    this.agregarProducto.emit(product);
  }
}
