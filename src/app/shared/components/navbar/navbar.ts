import { Component, inject } from '@angular/core';
import { routes } from '../../../app.routes';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-navbar',
  imports: [AsyncPipe, RouterLink],
  templateUrl: './navbar.html',
})
export class Navbar {

  router = inject(Router);

  routes = routes.map(route => ({
    path: route.path,
    title: `${route.title ?? 'Mapas en Angular'}`,
  })).filter(route => route.path !== '**')

  //con el $ se indica que es un observable y necesita suscripcion
  pageTitle$ = this.router.events.pipe(
    filter(event => event instanceof NavigationEnd),
    map(event => event.url),
    map(url => routes.find(route => `/${route.path}` === url)?.title ?? 'Mapas') //aquí hago que recorra los maps y filtre los que coincida con la url
  )

  //ahora trabajamos con señales
  pageTitle = toSignal(
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(event => event.url),
      map(url => routes.find(route => `/${route.path}` === url)?.title ?? 'Mapas') //aquí hago que recorra los maps y filtre los que coincida con la url
    )
  )
}
