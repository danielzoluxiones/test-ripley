import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import NavbarComponent from './shared/components/nav-bar/navbar.component';

@Component({
  standalone: true,
  selector: 'app-layout',
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './layout.component.html',
})
export class layoutPageComponent {
  title = 'frontend';

  //cargando = false;

  // mostrarSpinner() {
  //   this.cargando = true;
  //   // Simular carga
  //   setTimeout(() => (this.cargando = false), 4000);
  // }

  // ocultarSpinner() {
  //   this.cargando = false; // lo cierra cuando el hijo emite
  // }
}
