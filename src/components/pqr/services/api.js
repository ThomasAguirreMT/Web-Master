
const API = "https://thomas.webmastercolombia.net";

const request = async (endpoint, options = {}) => {
    const response = await fetch(`${API}${endpoint}`, options);

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        const error = new Error(
            data.message || data.mensaje || "Error en la solicitud."
        );

        error.status = response.status;
        error.data = data;

        throw error;
    }

    return data;
};

// Catálogos
export const getTipos = () =>
    request("/tipos-pqr");

export const getTiposIdentificacion = () =>
    request("/tipos-identificacion");

export const getSolicitudes = (idTipo) =>
    request(`/solicitudes/${idTipo}`);

export const getMotivos = (idSolicitud) =>
    request(`/motivos/${idSolicitud}`);

// Registro de PQR
export const enviarPQR = (form, file, token) => {
    const formData = new FormData();

    Object.keys(form).forEach(key => {
        formData.append(key, form[key] ?? "");
    });

    formData.append("token", token);

    if (file) {
        formData.append("archivo", file);
    }

    return request("/pqr", {
        method: "POST",
        body: formData
    });
};
// Solicitar código
export const enviarCodigo = (correo) => {
    return request("/correo/enviar-codigo", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ correo })
    });
};

// Verificar código y recibir token
export const verificarCodigo = (correo, codigo) => {
    return request("/correo/verificar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ correo, codigo })
    });
};
