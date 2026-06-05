import { Component, OnInit } from '@angular/core';
import { Producto } from './models/producto';
import { ProductoService } from './services/producto.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {

  productos: Producto[] = [];

  producto: Producto = {
    codigo:'',
    nombre:'',
    descripcion:'',
    precio:0,
    cantidad:0,
    estado:'Activo'
  };

  editando = false;

  constructor(private service: ProductoService){}

  ngOnInit(): void {
    this.listar();
  }

  listar(){
    this.service.listar().subscribe(data=>{
      this.productos = data;
    });
  }

  guardar(){

    if(this.editando){

      this.service.actualizar(
        this.producto.id!,
        this.producto
      ).subscribe(()=>{
        this.cancelar();
        this.listar();
      });

    }else{

      this.service.guardar(this.producto)
      .subscribe(()=>{
        this.cancelar();
        this.listar();
      });

    }
  }

  editar(producto: Producto){
    this.producto = {...producto};
    this.editando = true;
  }

  eliminar(id:number){

    this.service.eliminar(id)
    .subscribe(()=>{
      this.listar();
    });

  }

  cancelar(){

    this.producto = {
      codigo:'',
      nombre:'',
      descripcion:'',
      precio:0,
      cantidad:0,
      estado:'Activo'
    };

    this.editando = false;
  }
}
