package com.monti.productos.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.monti.productos.model.Producto;

public interface ProductoRepository extends JpaRepository<Producto, Long>{

    Optional<Producto> findByCodigo(String codigo);

}