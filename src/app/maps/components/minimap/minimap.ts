import { AfterViewInit, Component, ElementRef, input, signal, viewChild } from '@angular/core';

import maplibregl, { LngLatLike, Marker } from 'maplibre-gl';
//import 'maplibre-gl/dist/maplibre-gl.css';

@Component({
  selector: 'app-minimap',
  imports: [],
  templateUrl: './minimap.html',
  styles: `
  div{
    width: 100%;
    height: 260px;
  }
  `

})
export class Minimap implements AfterViewInit {

  divElement = viewChild<ElementRef>('mapa')

  lngLat = input.required<{ lng: number, lat: number }>()
  zoom = input<number>(14);

  /*
  // o bien como hice yo aquí abajo y llamar en coordenadas a lngLat
  longitud = input.required<number>();
  latitud = input.required<number>();

  coordenadas(): maplibregl.LngLat {
    return new maplibregl.LngLat(this.longitud(), this.latitud());
  }
    */

  async ngAfterViewInit() {

    if (!this.divElement()?.nativeElement) return;

    //hacemos un delay de 80ms para que cargue bien
    await new Promise((resolver) => setTimeout(resolver, 80));

    const elemento = this.divElement()?.nativeElement;

    const map = new maplibregl.Map({
      container: elemento,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      zoom: this.zoom(),
      center: this.lngLat(),
      interactive: false,
      pitch:30,

    });


    //MARCADOR
    const marcador = new maplibregl.Marker({
      draggable: false, //me permit mover el marcador
      color: 'red',

    })
      .setLngLat(this.lngLat())
      .addTo(map)

    /*
  //me permite ver los nuevos datos del marcador
  marcador.on('dragend', (evento) => {
    console.log(event)
  })    //Fin marcador
*/



  }    //fin async ngAfterViewInit()

}
