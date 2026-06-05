CREATE DATABASE productoDb;
USE productoDb;

CREATE TABLE producto(
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(50) UNIQUE NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    descripcion VARCHAR(255),
    precio DOUBLE NOT NULL,
    cantidad INT NOT NULL,
    estado VARCHAR(20) NOT NULL
);