
export function compararPassword(psw1, psw2){
  if(psw1 === psw2){
    return true;
  }
  else{
    return false;
  }
}

export function validarEmail(valor) {
  if (/^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i.test(valor)){
    return true;
  } else {
    return false;
  }
}

export const formatDate = (fechaLocal) => {
  return fechaLocal.getFullYear() + "-" + (fechaLocal.getMonth() + 1) + "-" + fechaLocal.getDate()
}

export function comprobarEdad(fechaUsuario){
  const fechaL = new Date();

  //const formatDate = (fechaLocal) => {return fechaLocal.getFullYear() + "-" + (fechaLocal.getMonth() + 1) + "-" + fechaLocal.getDate()}
  const fechaLocal = formatDate(fechaL);

  const edad = fechaLocal - fechaUsuario;

  console.log("fechaLocal "+fechaLocal+" - fechaUsuario "+fechaUsuario+" - edad "+edad);

}