import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-barra-ricerca',
  imports: [],
  templateUrl: './barra-ricerca.html',
  styleUrl: './barra-ricerca.css',
})
export class BarraRicerca {
  @Output() testoCambiato = new EventEmitter<string>();

  onInput(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.testoCambiato.emit(inputElement.value);
  }
}
