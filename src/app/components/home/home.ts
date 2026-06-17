import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductList } from '../../product-list/product-list';
import { Product } from '../../models/product'; 

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ProductList], 
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {


  onProdottoAggiunto(prodotto: Product) {
    console.log('Prodotto ricevuto nella Home:', prodotto);
  }
}