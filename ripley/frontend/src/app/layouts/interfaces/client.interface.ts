export interface Client {
  id: number;
  name: string;
  last: string;
  email: string;
  pais: string;
  direccion: string;
  ciudad: string;
  provincia: string;
  dni: string;
  createdAt: string; // si prefieres Date: Date
  updatedAt: string; // si prefieres Date: Date
  userId: number;
}