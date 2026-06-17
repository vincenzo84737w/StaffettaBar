import { Component, Output, EventEmitter, inject } from '@angular/core';
import { Product } from '../models/product';
import { ProductCard } from '../product-card/product-card';
import { ProductService } from '../services/product';
import { CommonModule } from '@angular/common';
import { BarraRicerca } from '../barra-ricerca/barra-ricerca';
import { Router } from '@angular/router';


@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductCard, BarraRicerca, CommonModule],
  templateUrl: './product-list.html',
})
export class ProductList {
private router = inject(Router);
@Output() prodottoAggiunto = new EventEmitter<Product>();

private productService = inject(ProductService);

products: Product[] = this.productService.getProducts();


onSearch(query: string) {
    this.products = this.productService.search(query);
  }

  onAdd(product: Product) {
    console.log('Aggiunto:', product);
    this.prodottoAggiunto.emit(product);
  }
  toggleStock(product: Product) {
    this.productService.toggleProductStock(product);
    this.products = this.productService.getProducts();
  }

  navigaA(nomeBirra: string) {
  const urlSicuro = nomeBirra
    .toLowerCase()
    .replace(/ /g, '-')
    .replace(/[()]/g, ''); 
    
  this.router.navigate(['/products', urlSicuro]);
}
}
