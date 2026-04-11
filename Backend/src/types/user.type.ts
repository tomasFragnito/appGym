export interface User {
    id: number;
    nombre: string;
    apellido: string;
    fechaNacimiento: string;
    correoElectronico: string;
    password: string;
    numeroDocumento: string;
    celular: string;
    telefonoLinea: string;
    direccion: string;
    localidad: string;
    tieneObraSocial: boolean;
    obraSocial: string;
    tienePatologia: boolean;
    tipoPatologia: string;
    detallePatologia: string;
    tuvoIntervenciones: boolean;
    detalleIntervencionQuirurgica: string;
    esAlergico: boolean;
    detalleAlergia: string;
    autorizaRetirarseSolo: boolean;
}