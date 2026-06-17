import { Component, Input, Output, EventEmitter, } from '@angular/core';
import { Product } from '../models/product';

@Component({
  selector: 'app-scontrino',
  standalone: true, 
  imports: [],
  templateUrl: './scontrino.html',
  styleUrl: './scontrino.css'
})
export class Scontrino {

  @Input() listaOrdine: Product[] = [];
  @Input() valuta: string = 'EUR';

  @Output() prodottoRimosso = new EventEmitter<number>();
  @Output() ordineSvuotato = new EventEmitter<void>();


  get totaleOrdine(): number {
    return this.listaOrdine.reduce((acc, item) => acc + (Number(item.price) || 0), 0);
  }
}
