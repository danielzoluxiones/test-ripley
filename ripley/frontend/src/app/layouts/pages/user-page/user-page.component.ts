import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  OnInit,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import AlertComponent from '../../components/alert/alert.component';
import { ClienteService } from '../../../services/apiclient.service';
import { Client } from '../../interfaces/client.interface';


@Component({
  standalone: true,
  selector: 'app-user-page',
  imports: [CommonModule, AlertComponent],
  templateUrl: './user-page.component.html',
  styleUrl: './user-page.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserPageComponent implements OnInit {
  title: string = 'Usuario';
  mostrarError: boolean = false;
  mostrarExito: boolean = true;

  clients: Client[]=[];

  constructor(private clientService: ClienteService) {}

  ngOnInit(): void {
    this.listClients();
  }

  listClients() {
    this.clientService.getClient().subscribe({
      next: (data)  => {
        this.clients = data;
        console.log('clients', data)
      },
      error: (err) => {
        console.error('Error al obtener clientes:', err);
      }
    })
  }

}
