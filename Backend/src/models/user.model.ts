import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";

export class Usuario extends Model {
    declare id: number;
    declare fechaCreacion: Date;
    declare nombre: string;
    declare apellido: string;
    declare fechaNacimiento: string;
    declare correoElectronico: string;
    declare password: string;
    declare numeroDocumento: string;
    declare celular: string;
    declare telefonoLinea: string;
    declare direccion: string;
    declare localidad: string;
    declare tieneObraSocial: boolean;
    declare obraSocial: string;
    declare tienePatologia: boolean;
    declare tipoPatologia: string;
    declare detallePatologia: string;
    declare tuvoIntervenciones: boolean;
    declare detalleIntervencionQuirurgica: string;
    declare esAlergico: boolean;
    declare detalleAlergia: string;
    declare autorizaRetirarseSolo: boolean;
}

Usuario.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    fechaCreacion: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    nombre: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    apellido: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    fechaNacimiento: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    correoElectronico: {
        type: DataTypes.STRING(150),
        allowNull: false,
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING(255),
        allowNull: false,
    },
    numeroDocumento: {
        type: DataTypes.STRING(25),
        allowNull: false,
    },
    celular: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    telefonoLinea: {
        type: DataTypes.STRING,
    },
    direccion: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    localidad: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    tieneObraSocial: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
    },
    obraSocial: {
        type: DataTypes.STRING,
    },
    tienePatologia: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
    },
    tipoPatologia: {
        type: DataTypes.STRING,
    },
    detallePatologia: {
        type: DataTypes.STRING,
    },
    tuvoIntervenciones: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
    },
    detalleIntervencionQuirurgica: {
        type: DataTypes.STRING,
    },
    esAlergico: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
    },
    detalleAlergia: {
        type: DataTypes.STRING,
    },
    autorizaRetirarseSolo: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
    }
}, {
    sequelize,
    modelName: "Usuario",
    tableName: "usuarios",
    timestamps: false
});