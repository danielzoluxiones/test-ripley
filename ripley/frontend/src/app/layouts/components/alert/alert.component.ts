import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-alert',
  imports: [CommonModule],
  templateUrl: './alert.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class AlertComponent {
  @Input() mostrar: boolean = false;           // Controla si se muestra
  @Input() mensaje: string = '';               // Texto dinámico
  @Input() tipo: 'success' | 'danger' | 'info' | 'warning' = 'info'; // Tipo de alerta

  @Output() cerrarAlert = new EventEmitter<void>();

  cerrar() {
    this.cerrarAlert.emit();
  }

  get clases() {
    switch (this.tipo) {
      case 'success':
        return 'text-green-800 bg-green-50 dark:bg-green-900 dark:text-green-400';
      case 'danger':
        return 'text-red-800 bg-red-50 dark:bg-gray-800 dark:text-red-400';
      case 'warning':
        return 'text-yellow-800 bg-yellow-50 dark:bg-gray-800 dark:text-yellow-400';
      default:
        return 'text-blue-800 bg-blue-50 dark:bg-gray-800 dark:text-blue-400';
    }
  }
}
