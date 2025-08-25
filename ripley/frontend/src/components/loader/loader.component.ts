import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { LoaderService } from '../../app/services/loader.service';
import { Observable } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-loader',
  imports: [CommonModule],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoaderComponent {
  // @Input() mostrar: boolean = false; // El padre controla si se muestra
  // @Output() cerrarSpinner = new EventEmitter<void>(); // Notifica al padre

  // cerrar() {
  //   this.cerrarSpinner.emit(); // emite evento al padre
  // }

  // private loaderService = inject(LoaderService);
  // mostrar = false;

  // constructor() {
  //   this.loaderService.loading$.subscribe(estado => {
  //     console.log("an", estado)
  //     this.mostrar = estado;
  //       console.log("des", estado)
  //   });
  // }
  //  mostrar = false;

  // constructor(private loaderService: LoaderService) {
  //   this.loaderService.loading$.subscribe(state => {
  //     this.mostrar = state;
  //     console.log('Loader state:', state)
  //   });
  // }

   mostrar$!: Observable<boolean>;

  constructor(private loaderService: LoaderService) {
    this.mostrar$ = this.loaderService.loading$;
  }
}
