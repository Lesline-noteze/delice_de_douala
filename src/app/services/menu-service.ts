
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { httpResource } from '@angular/common/http';
import { plat } from '../models/plat';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  readonly menu = httpResource<plat[]>(() =>
    `${environment.serverUrl}/plats.json`
  );

}

