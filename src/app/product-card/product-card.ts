import { Component, EventEmitter, Inject, Input, Output } from '@angular/core';
import { Product } from '../models/product';
import { ProductList } from '../product-list/product-list';
import { Router as NavigationRouter} from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  
  @Input() product!: Product; 

  @Output() prodottoAggiunto = new EventEmitter<Product>();
  @Output() cambiaStato = new EventEmitter<Product>();
  @Output() visualizzaDettaglio = new EventEmitter<string>();

 vaiAlDettaglio() {
    if (this.product && this.product.name) {
      this.visualizzaDettaglio.emit(this.product.name);
    }
  }
}
