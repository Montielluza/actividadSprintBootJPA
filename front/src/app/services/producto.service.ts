import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private api = 'http://localhost:8080/productos';

  constructor(private http: HttpClient) { }

  listar(): Observable<Producto[]>{
    return this.http.get<Producto[]>(this.api);
  }

  guardar(producto: Producto){
    return this.http.post(this.api, producto);
  }

  actualizar(id:number, producto:Producto){
    return this.http.put(`${this.api}/${id}`, producto);
  }

  eliminar(id:number){
    return this.http.delete(`${this.api}/${id}`);
  }
}
