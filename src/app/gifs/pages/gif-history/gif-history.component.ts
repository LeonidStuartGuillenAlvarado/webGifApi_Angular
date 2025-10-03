import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { GifService } from '../../services/gifs.service';
import { GifListComponent } from "../../components/gif-list/gif-list.component";

@Component({
  selector: 'app-gif-history',
  imports: [GifListComponent],
  templateUrl: './gif-history.component.html',
})
export default class GifHistoryComponent {
  //inyecta el ActivatedRoute para acceder a los parametros de la ruta
  //en pocas palabras, para acceder al :query de la ruta history/:query

  // query = inject(ActivatedRoute).params.subscribe((params) =>{
  //   console.log(params['query']);
  // })

  //este es el equivalente a lo de arriba pero usando toSignal
  //toSignal convierte un observable en una señal
  //y una señal es una variable reactiva que se actualiza automaticamente
  //cuando su valor cambia
  //en este caso, cuando cambian los parametros de la ruta
  //la señal query se actualiza automaticamente con el nuevo valor del parametro query

  gifService = inject(GifService);
  query = toSignal(inject(ActivatedRoute).params.pipe(map((params) => params['query'])));

  gifsByKey = computed(() => {
    return this.gifService.getHistoryGifs(this.query());
  });
}
