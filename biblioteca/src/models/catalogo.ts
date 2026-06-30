export interface Catalogo {
    id_libro: number;
    titulo: string;
    autor: string;
    editorial: string;
    anio_publicacion: number;
    precio: number;
    stock: number;
    categoria: number;
    descripcion: string;
    disponible: boolean;
}