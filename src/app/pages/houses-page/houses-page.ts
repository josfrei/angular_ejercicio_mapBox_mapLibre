import { Component, signal } from '@angular/core';
import {v4 as uuid} from 'uuid';
import { Minimap } from "../../maps/components/minimap/minimap";

interface HouseProperty {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  lngLat: { lng: number; lat: number };
  tags: string[];
}

@Component({
  selector: 'app-houses-page',
  imports: [Minimap],
  templateUrl: './houses-page.html',
})
export class HousesPage {

houses = signal<HouseProperty[]>([
    {
      id: uuid(),
      nombre: 'Villa Serenidad',
      descripcion:
        'Un refugio tranquilo con vistas panorámicas al mar y jardines exuberantes.',
      precio: 500_000,
      lngLat: { lng: -0.861526, lat: 41.65649 },
      tags: ['Villa', 'Mar', 'Jardines'],
    },
    {
      id: uuid(),
      nombre: 'Casa del Sol',
      descripcion:
        'Una casa luminosa y acogedora con amplias terrazas y piscina privada.',
      precio: 750_000,
      lngLat: { lng: -0.862, lat: 41.657 },
      tags: ['Casa', 'Sol', 'Terrazas'],
    },
    {
      id: uuid(),
      nombre: 'Residencia Esmeralda',
      descripcion:
        'Elegante propiedad con acabados de lujo y un diseño arquitectónico moderno.',
      precio: 1_200_000,
      lngLat: { lng: -0.863, lat: 41.658 },
      tags: ['Casa', 'Esmeralda', 'Acabados'],
    },
    {
      id: uuid(),
      nombre: 'Hacienda del Lago',
      descripcion:
        'Encantadora hacienda con acceso directo al lago y un entorno natural impresionante.',
      precio: 950_000,
      lngLat: { lng: -0.864, lat: 41.659 },
      tags: ['Casa', 'Lago', 'Hacienda'],
    },
  ]);

}
