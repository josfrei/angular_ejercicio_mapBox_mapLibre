import { AfterViewInit, Component, effect, ElementRef, signal, viewChild } from '@angular/core';

import maplibregl from 'maplibre-gl';
//import 'maplibre-gl/dist/maplibre-gl.css'; //Lo añado en angular.json para importarlo completamente a la hora de desplegar

import { environment } from '../../../environments/environment.development';
import { DecimalPipe, JsonPipe } from '@angular/common';

const API_KEY_MAP_TILER = environment.API_KEY_MAP_TILER;

@Component({
  selector: 'app-fullscreen-map-page',
  imports: [
    DecimalPipe,
    JsonPipe
  ],
  templateUrl: './fullscreen-map-page.html',
  styles: `
  div{
    width: 100vw;
    height: calc( 100vh - 64px);
  }
  #controls{
    background-color: white;
    padding:10px;
    border-radius: 5px;
    position:fixed;
    bottom: 25px;
    right:20px;
    z-index: 9999;
    box-shadow: 0 0 10px 0;
    border: 1px solid #e2e8f0;
    width: 250px;
  }
  `
})
export class FullscreenMapPage implements AfterViewInit {

  divElement = viewChild<ElementRef>('mapa')

  map = signal<maplibregl.Map | null>(null)

  zoom = signal(14);

  coordinates = signal({
    lng: -8.644575105492782,
    lat: 42.42991478532643,
  })


  zoomEffect = effect(() => {
    if (!this.map()) return;

    this.map()?.setZoom(this.zoom());
    //this.map()?.zoomTo(this.zoom()) //de esta manera es más amigable, lo hace más 'degradado'

  })


  async ngAfterViewInit() {

    if (!this.divElement()?.nativeElement) return;

    //hacemos un delay de 80ms para que cargue bien
    await new Promise((resolver) => setTimeout(resolver, 80));


    const elemento = this.divElement()?.nativeElement;

    const { lng, lat } = this.coordinates();


    const map = new maplibregl.Map({
      container: elemento,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      zoom: this.zoom(),
      center: [lng, lat],
    });

    //para ampliar el mapa y quita todos los ocntroles
    map.addControl(new maplibregl.FullscreenControl());

    //activa los controles laterales de ampliar, disminuir y localizar norte
    map.addControl(new maplibregl.NavigationControl());

    //muestra la escala
    map.addControl(new maplibregl.ScaleControl());

    this.mapListeners(map);

  }    //fin async ngAfterViewInit()


  //esto lo hacemos apra que cada vez que el valor zoom cmabie se actualice
  //pensado con el ratón
  mapListeners(map: maplibregl.Map) {
    map.on('zoomend', (evento) => {
      const newZoom = evento.target.getZoom();
      this.zoom.set(newZoom);
    })


    map.on('moveend', () => {
      const centroMapa = map.getCenter();
      this.coordinates.set(centroMapa);
    })

    this.map.set(map);
  }

}
