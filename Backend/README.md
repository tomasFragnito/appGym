
REGISTRO


DATOS QUE VIENEN DEL FRONT:

nombre: string                          // Required
apellido: string                        // Required
fechaNacimiento: string                 // Required
correoElectronico: string               // Required
numeroDocumento: string | number        // Required
celular: string                         // Optional
telefonoLinea: string                   // Optional
direccion: string                       // Optional
localidad: string                       // Optional
tieneObraSocial: boolean                // Required
obraSocial: string                      // Optional
tienePatologia: boolean                 // Required
tipoPatologia: string                   // Optional
detallePatologia: string                // Optional
tuvoIntervenciones: boolean             // Required
detalleIntervencionQuirurgica: string   // Optional
esAlergico: boolean                     // Required
detalleAlergia: string                  // Optional
autorizaRetirarseSolo: boolean          // Required


DISEÑO DB:

USER:
ID: int
fechaCreacion: date

nombre: string                          
apellido: string                        
fechaNacimiento: string                 
correoElectronico: string               
numeroDocumento: string | number        
celular: string                         
telefonoLinea: string                   
direccion: string                       
localidad: string                       
tieneObraSocial: boolean                
obraSocial: string                      
tienePatologia: boolean                 
tipoPatologia: string                   
detallePatologia: string                
tuvoIntervenciones: boolean             
detalleIntervencionQuirurgica: string   
esAlergico: boolean                     
detalleAlergia: string                  
autorizaRetirarseSolo: boolean 

Carnet:
ID : int
userID : int
bonoEspecial: boolean
fechaVencimiento: date
fechaInscripcion: date

FACTURA:
ID: int
carnetID: int
fechaCreacion
ubicacion: string (es un archivo pdf, png o jpg)