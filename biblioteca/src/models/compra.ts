import {EstadoCompra} from "./estadoCompra"
import {DetalleCompra} from "./detalleCompra"

export interface Compra {
    id_compra: number;
    id_usuario: number;
    fecha: Date;
    total: number;
    estado: EstadoCompra;
    libros: DetalleCompra[];
}