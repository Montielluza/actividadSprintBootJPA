package com.monti.productos.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.monti.productos.model.Producto;
import com.monti.productos.repository.ProductoRepository;

@Service
public class ProductoService {

    private final ProductoRepository repository;

    public ProductoService(ProductoRepository repository) {
        this.repository = repository;
    }

    public List<Producto> listar() {
        return repository.findAll();
    }

    public Producto buscarPorId(Long id) {
        return repository.findById(id).orElse(null);
    }

    public Producto guardar(Producto producto) {

        if(producto.getNombre().isEmpty()){
            throw new RuntimeException("Nombre obligatorio");
        }

        if(producto.getPrecio() < 0){
            throw new RuntimeException("Precio inválido");
        }

        if(producto.getCantidad() < 0){
            throw new RuntimeException("Cantidad inválida");
        }

        if(repository.findByCodigo(producto.getCodigo()).isPresent()){
            throw new RuntimeException("Código repetido");
        }

        return repository.save(producto);
    }

    public Producto actualizar(Long id, Producto producto) {

        Producto existente = repository.findById(id).orElse(null);

        if(existente == null){
            return null;
        }

        existente.setCodigo(producto.getCodigo());
        existente.setNombre(producto.getNombre());
        existente.setDescripcion(producto.getDescripcion());
        existente.setPrecio(producto.getPrecio());
        existente.setCantidad(producto.getCantidad());
        existente.setEstado(producto.getEstado());

        return repository.save(existente);
    }

    public void eliminar(Long id) {
        repository.deleteById(id);
    }
}