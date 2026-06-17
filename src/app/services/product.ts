import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
    providedIn: 'root'
})
export class ProductService{

 private products: Product[] = [
  { 
    name: 'staffetta Guiness (0.2)', 
    price: 3.00, 
    inStock: true, 
    image: 'https://images.unsplash.com/photo-1566633806327-68e152aaf26d?w=400' 
  },
  { 
    name: 'staffa Guiness (0.3)', 
    price: 4.50, 
    inStock: true, 
    image: 'https://images.unsplash.com/photo-1566633806327-68e152aaf26d?w=400' 
  },
  { 
    name: 'iperstaffa Guiness (1.0)', 
    price: 9.00, 
    inStock: false, // Magari il fusto da litro è temporaneamente esaurito!
    image: 'https://images.unsplash.com/photo-1566633806327-68e152aaf26d?w=400'
  },

  { 
    name: 'staffetta pils (0.2)', 
    price: 2.50, 
    inStock: true, 
    image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400' 
  },
  { 
    name: 'staffa pils (0.3)', 
    price: 3.50, 
    inStock: true, 
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400' 
  },
  { 
    name: 'iperstaffa pils (1.0)', 
    price: 8.00, 
    inStock: true, 
    image: 'https://images.unsplash.com/photo-1518176258769-f227c798150e?w=400' 
  }
];

//restituisce la lista dei prodotti
  getProducts(): Product[] {
    return this.products;
  }

//funzione di ricerca per nome del prodotto
search(query: string): Product[] {
  if (!query || query.trim() === '') {
    return this.products;
  }
  const lowerQuery = query.toLowerCase();
  
  return this.products.filter(product => 
    product.name.toLowerCase().includes(lowerQuery)
  );
}

  toggleProductStock(product: Product) {
    product.inStock = !product.inStock;
  }
}
