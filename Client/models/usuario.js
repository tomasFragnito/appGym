export class Usuario {
    /**
     * @param {Object} datos
     * @param {string} datos.nombre
     * @param {string} datos.apellido
     * @param {string} datos.fechaNacimiento
     * @param {string} datos.correoElectronico
     * @param {string} datos.password
     * @param {string|number} datos.numeroDocumento
     * @param {string} datos.celular
     * @param {string} datos.telefonoLinea
     * @param {string} datos.direccion
     * @param {string} datos.localidad
     * @param {boolean} datos.tieneObraSocial
     * @param {string} datos.obraSocial
     * @param {boolean} datos.autorizaRetirarseSolo
     * @param {boolean} datos.tienePatologia
     * @param {string} datos.tipoPatologia
     * @param {string} datos.detallePatologia
     * @param {boolean} datos.tuvoIntervenciones
     * @param {string} datos.detalleIntervencionQuirurgica
     * @param {boolean} datos.esAlergico
     * @param {string} datos.detalleAlergia
     */
    constructor({
        nombre,
        apellido,
        fechaNacimiento,
        correoElectronico,
        password,
        numeroDocumento,
        celular,
        telefonoLinea,
        direccion,
        localidad,
        tieneObraSocial,
        obraSocial,
        autorizaRetirarseSolo,
        tienePatologia,
        tipoPatologia,
        detallePatologia,
        tuvoIntervenciones,
        detalleIntervencionQuirurgica,
        esAlergico,
        detalleAlergia
    }) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.fechaNacimiento = fechaNacimiento;
        this.correoElectronico = correoElectronico;
        this.password = password;
        this.numeroDocumento = numeroDocumento;
        this.celular = celular;
        this.telefonoLinea = telefonoLinea;
        this.direccion = direccion;
        this.localidad = localidad;
        this.tieneObraSocial = tieneObraSocial;
        this.obraSocial = obraSocial;
        this.autorizaRetirarseSolo = autorizaRetirarseSolo;
        this.tienePatologia = tienePatologia;
        this.tipoPatologia = tipoPatologia;
        this.detallePatologia = detallePatologia;
        this.tuvoIntervenciones = tuvoIntervenciones;
        this.detalleIntervencionQuirurgica = detalleIntervencionQuirurgica;
        this.esAlergico = esAlergico;
        this.detalleAlergia = detalleAlergia;
    }

    static saveToken(token) {
        localStorage.setItem("token", token);
    }

    static getToken() {
        return localStorage.getItem("token");
    }

    static closeSession() {
        localStorage.removeItem("token");
    }
}