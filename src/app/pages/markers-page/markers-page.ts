import { AfterViewInit, Component, ElementRef, signal, viewChild } from '@angular/core';
import { environment } from '../../../environments/environment';

import maplibregl, { LngLatLike, Marker } from 'maplibre-gl';
//import 'maplibre-gl/dist/maplibre-gl.css';

import { v4 as UUIDv4 } from 'uuid';
import { JsonPipe } from '@angular/common';

const API_KEY_MAP_TILER = environment.API_KEY_MAP_TILER;

interface MarkerInterface {
  id: string,
  marcadorMapa: maplibregl.Marker;
}


@Component({
  selector: 'app-markers-page',
  imports: [JsonPipe],
  templateUrl: './markers-page.html',
})
export class MarkersPage implements AfterViewInit {

  divElement = viewChild<ElementRef>('mapa')
  map = signal<maplibregl.Map | null>(null)
  listaMarcadores = signal<MarkerInterface[]>([])

  async ngAfterViewInit(): Promise<void> {

    if (!this.divElement()?.nativeElement) return;

    //hacemos un delay de 80ms para que cargue bien
    await new Promise((resolver) => setTimeout(resolver, 80));

    const elemento = this.divElement()?.nativeElement;

    const map = new maplibregl.Map({
      container: elemento,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      zoom: 14,
      center: [-8.644575105492782, 42.42991478532643],
    });



    //MARCADOR
    const marcador = new maplibregl.Marker({
      draggable: false, //me permit mover el marcador
      color: 'red',

    })
      // .setLngLat([ -8.637144196132285, 42.44665656336141])
      .setLngLat([-8.637144196132285, 42.44665656336141])
      .addTo(map)

    marcador.on('dragend', (evento) => {
      console.log(event)
    })



    this.mapListeners(map);

  }    //fin async ngAfterViewInit()


  mapListeners(map: maplibregl.Map) {

    map.on('click', (event) => this.crearMarcadorAlClick(event))

    this.map.set(map);
  }

  crearMarcadorAlClick(event: maplibregl.MapMouseEvent) {

    if (!this.map()) return
    const map = this.map()!;

    const color = '#xxxxxx'.replace(/x/g, (y) =>
      ((Math.random() * 16) | 0).toString(16)
    );

    console.log("Longitud: ", event.lngLat.lng, " latitud: ", event.lngLat.lat);

    const coordenadas = event.lngLat;

    //MARCADOR
    const marcador2 = new maplibregl.Marker({
      draggable: false, //me permit mover el marcador
      color: color,

    })
      .setLngLat(coordenadas)
      .addTo(map);

    const nuevoMarcador: MarkerInterface = {
      id: UUIDv4(),
      marcadorMapa: marcador2
    }

    //cualquiera de las dos opciones son válidas
    // this.marcadores.set([nuevoMarcador, ...this.marcadores()])
    this.listaMarcadores.update((marcadores) => [nuevoMarcador, ...marcadores]);
    console.log(this.listaMarcadores())
  }

  irAlMarcador(lngLat: LngLatLike) {
    if (!this.map()) return

    this.map()?.flyTo({
      center: lngLat,
    })
  }


  borrarMarcador(marcador: MarkerInterface) {
    if (!this.map()) return

    const map = this.map()!;

    marcador.marcadorMapa.remove(); //lo eliminamos del mapa

    this.listaMarcadores.set(this.listaMarcadores().filter((m) => m.id !== marcador.id));
    //Se pede hacer con update
    //this.listaMarcadores.update(this.listaMarcadores().filter((m) => m.id !== marcador.id));
  }
}
