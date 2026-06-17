import { Component, signal, inject} from '@angular/core';
import { Scontrino } from './scontrino/scontrino';
import { Product } from './models/product';
import { ProductList } from './product-list/product-list';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductList, Scontrino, RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private router = inject(Router);
  storeName: string = 'Staffetta Bar';
  currency: string = 'EUR';
  ordine: Product[] = [];
  

  onProdottoAggiunto(product: Product) {
    this.ordine = [...this.ordine, product];
  }

  onRimuoviProdotto(index: number) {
    this.ordine = this.ordine.filter((_, i) => i !== index);
  }

  onSvuotaOrdine() {
    this.ordine = [];
    console.log('Ordine svuotato!');
  }
  tornaAlloStore() {
  this.router.navigate(['/']); // Torna alla pagina iniziale dove c'è lo store completo
}
}