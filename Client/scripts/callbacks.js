

export async function registrarUsuario(usuario) {
    console.log("desde front callback enviando datos de registro: "+usuario);
    try {
        const response = await fetch("http://localhost:3000/api/user/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(usuario)
        });

        if (!response.ok) {
            throw new Error("Error al crear el usuario");
        }

        console.log("Usuario registrado correctamente");

        localStorage.removeItem("registroFase1");
        localStorage.removeItem("registroFase2");

    } catch (error) {
        console.error("Error (No se pudo registrar el usuario) :", error);
    }

}

export async function iniciarSesion(credenciales) {
    const respuesta = await fetch("http://localhost:3000/api/user/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(credenciales)
    });

    if (!respuesta.ok) {
        throw new Error("Correo o contraseña incorrectos.");
    }

    return await respuesta.json();
}