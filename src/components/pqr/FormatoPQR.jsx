import { useState, useEffect, useRef } from "react";
import "./FormatoPQR.css";

import Header from "./components/Header";
import Progress from "./components/Progress";
import StepOne from "./components/StepOne";
import StepTwo from "./components/StepTwo";
import StepThree from "./components/StepThree";
import StepFour from "./components/StepFour";
import Success from "./components/Success";

import {
    getTipos,
    getTiposIdentificacion,
    getSolicitudes,
    getMotivos,
    enviarPQR,
    enviarCodigo,
    verificarCodigo,
} from "./services/api";

import { validateField } from "./utils/validation";

export default function PQR() {
    // =========================
    // ESTADOS
    // =========================

    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [radicado, setRadicado] = useState("");

    const [tipos, setTipos] = useState([]);
    const [tiposId, setTiposId] = useState([]);
    const [solicitudes, setSolicitudes] = useState([]);
    const [motivos, setMotivos] = useState([]);

    const [file, setFile] = useState(null);
    const [fileError, setFileError] = useState("");

    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    const [codigo, setCodigo] = useState("");
    const [correoVerificado, setCorreoVerificado] = useState(false);
    const [enviandoCodigo, setEnviandoCodigo] = useState(false);
    const [verificandoCodigo, setVerificandoCodigo] = useState(false);
    const [mensajeCodigo, setMensajeCodigo] = useState("");

    const ultimoCorreo = useRef("");
    const timerCorreo = useRef(null);
    const verificacionEnCurso = useRef(false);
    const [tokenVerificacion, setTokenVerificacion] = useState("");

    const [form, setForm] = useState({
        nombre: "",
        tipo_identificacion: "",
        documento: "",
        correo: "",
        telefono: "",
        tipo: "",
        area: "",
        motivo: "",
        asunto: "",
        descripcion: "",
    });

    // =========================
    // ACTUALIZAR CAMPOS
    // =========================

    const set = (key, value) => {
        setForm((prev) => ({
            ...prev,
            [key]: value,
        }));

        setTouched((prev) => ({
            ...prev,
            [key]: true,
        }));

        const error = validateField(key, value);

        setErrors((prev) => ({
            ...prev,
            [key]: error,
        }));

        // Si cambia el correo, debe verificarse nuevamente.
        if (key === "correo") {
            setCorreoVerificado(false);
            setTokenVerificacion("");
            setMensajeCodigo("");
            setCodigo("");

            ultimoCorreo.current = "";
            verificacionEnCurso.current = false;

            clearTimeout(timerCorreo.current);

            if (!error && value.trim()) {
                timerCorreo.current = setTimeout(() => {
                    enviarCodigoAutomatico(value.trim());
                }, 800);
            }
        }
    };

    // =========================
    // CARGAR DATOS INICIALES
    // =========================

    useEffect(() => {
        const cargarDatos = async () => {
            try {
                const [tiposData, tiposIdData] = await Promise.all([
                    getTipos(),
                    getTiposIdentificacion(),
                ]);

                setTipos(Array.isArray(tiposData) ? tiposData : []);
                setTiposId(Array.isArray(tiposIdData) ? tiposIdData : []);
            } catch (error) {
                console.error(
                    "Error al cargar los datos iniciales:",
                    error.response?.data || error.message || error
                );
            }
        };

        cargarDatos();

        return () => {
            clearTimeout(timerCorreo.current);
        };
    }, []);

    // =========================
    // SCROLL AL CAMBIAR DE PASO
    // =========================

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }, [step]);

    // =========================
    // OBTENER SOLICITUDES
    // =========================

    const handleTipo = async (value) => {
        set("tipo", value);
        set("area", "");
        set("motivo", "");

        setSolicitudes([]);
        setMotivos([]);

        if (!value) return;

        try {
            const data = await getSolicitudes(value);
            setSolicitudes(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error(
                "Error al cargar las solicitudes:",
                error.response?.data || error.message || error
            );
        }
    };

    // =========================
    // OBTENER MOTIVOS
    // =========================

    const handleSolicitud = async (value) => {
        set("area", value);
        set("motivo", "");

        setMotivos([]);

        if (!value) return;

        try {
            const data = await getMotivos(value);
            setMotivos(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error(
                "Error al cargar los motivos:",
                error.response?.data || error.message || error
            );
        }
    };

    // =========================
    // ENVIAR CÓDIGO DE VERIFICACIÓN
    // =========================

    const enviarCodigoAutomatico = async (correo) => {
        if (!correo) return;
        if (ultimoCorreo.current === correo) return;

        ultimoCorreo.current = correo;

        try {
            setEnviandoCodigo(true);
            setMensajeCodigo("");

            await enviarCodigo(correo);

            // Evita mostrar éxito si el correo cambió durante el envío.
            if (ultimoCorreo.current !== correo) return;

            setMensajeCodigo(
                "Te enviamos un código de verificación de seis dígitos."
            );
        } catch (error) {
            console.error(
                "Error al enviar el código:",
                error.response?.data || error.message || error
            );

            if (ultimoCorreo.current === correo) {
                ultimoCorreo.current = "";
                setMensajeCodigo(
                    "No fue posible enviar el código. Verifica el correo e inténtalo nuevamente."
                );
            }
        } finally {
            setEnviandoCodigo(false);
        }
    };

    // =========================
    // REENVIAR CÓDIGO
    // =========================

    const reenviarCodigo = async () => {
        const correo = form.correo.trim();

        if (!correo) {
            setMensajeCodigo("Ingresa primero tu correo electrónico.");
            return;
        }

        const errorCorreo = validateField("correo", correo);

        if (errorCorreo) {
            setMensajeCodigo(errorCorreo);
            return;
        }

        if (enviandoCodigo) return;

        // Permite enviar un nuevo código al mismo correo.
        ultimoCorreo.current = "";
        setCodigo("");
        setCorreoVerificado(false);
        setTokenVerificacion("");
        verificacionEnCurso.current = false;

        await enviarCodigoAutomatico(correo);
    };

    // =========================
    // VERIFICAR CÓDIGO
    // =========================

    const verificarCodigoCorreo = async (valor = codigo) => {
        const codigoIngresado = String(valor).trim();
        const correo = form.correo.trim();

        if (verificacionEnCurso.current || verificandoCodigo) return;

        if (!/^\d{6}$/.test(codigoIngresado)) {
            setCorreoVerificado(false);
            setMensajeCodigo("Ingresa el código completo de 6 dígitos.");
            return;
        }

        if (!correo) {
            setCorreoVerificado(false);
            setMensajeCodigo("Ingresa primero tu correo electrónico.");
            return;
        }

        const errorCorreo = validateField("correo", correo);

        if (errorCorreo) {
            setCorreoVerificado(false);
            setMensajeCodigo(errorCorreo);
            return;
        }

        verificacionEnCurso.current = true;

        try {
            setVerificandoCodigo(true);
            setMensajeCodigo("");

            const respuesta = await verificarCodigo(correo, codigoIngresado);

            if (!respuesta?.token) {
                throw new Error("El servidor no devolvió el token de verificación.");
            }

            setTokenVerificacion(respuesta.token);
            setCorreoVerificado(true);
            setMensajeCodigo("Correo verificado correctamente.");
        } catch (error) {
            console.error(
                "Error al verificar el código:",
                error.response?.data || error.message || error
            );

            setCorreoVerificado(false);
            setMensajeCodigo(
                error.response?.data?.mensaje ||
                error.response?.data?.message ||
                "El código es incorrecto o ha expirado. Inténtalo nuevamente."
            );
        } finally {
            verificacionEnCurso.current = false;
            setVerificandoCodigo(false);
        }
    };

    // =========================
    // VALIDAR LOS CAMPOS DE LA PQR
    // =========================

    const validarPQR = () => {
        const campos = ["tipo", "area", "motivo", "asunto", "descripcion"];
        const nuevosErrores = {};
        const nuevosTouched = { ...touched };

        campos.forEach((campo) => {
            nuevosTouched[campo] = true;
            nuevosErrores[campo] = validateField(campo, form[campo]);
        });

        setTouched(nuevosTouched);
        setErrors((prev) => ({
            ...prev,
            ...nuevosErrores,
        }));

        return campos.every((campo) => !nuevosErrores[campo]);
    };

    const irARevision = () => {
        if (!validarPQR()) {
            alert("Completa los campos obligatorios antes de revisar la solicitud.");
            return;
        }

        setStep(4);
    };

    // =========================
    // ENVIAR PQR
    // =========================

    const submit = async () => {
        if (loading) return;

        if (!correoVerificado || !tokenVerificacion) {
            alert(
                "Debes verificar tu correo electrónico antes de enviar la solicitud."
            );
            setStep(2);
            return;
        }

        if (!validarPQR()) {
            alert("Revisa los campos obligatorios de la solicitud.");
            setStep(3);
            return;
        }

        try {
            setLoading(true);

            const data = await enviarPQR(form, file, tokenVerificacion);

            setRadicado(data?.radicado || "");
            setTokenVerificacion("");
            setStep(5);
        } catch (error) {
            console.error(
                "Error al enviar la PQR:",
                error.response?.data || error.message || error
            );

            alert(
                error.response?.data?.mensaje ||
                error.response?.data?.message ||
                "No fue posible enviar la solicitud. Verifica tu conexión e inténtalo nuevamente."
            );
        } finally {
            setLoading(false);
        }
    };

    // =========================
    // OBTENER NOMBRES PARA EL RESUMEN
    // =========================

    const getTipoIdNombre = (id) => {
        const tipo = tiposId.find(
            (item) =>
                String(item.id_tipo_identificacion) === String(id) ||
                String(item.id) === String(id)
        );

        return (
            tipo?.tipo_identificacion ||
            tipo?.nombre ||
            tipo?.descripcion ||
            "No especificado"
        );
    };

    const getNombre = (lista, id) => {
        const elemento = lista.find(
            (item) =>
                String(item.id) === String(id) ||
                String(item.id_tipo) === String(id) ||
                String(item.id_solicitud) === String(id) ||
                String(item.id_motivo) === String(id)
        );

        return (
            elemento?.nombre ||
            elemento?.tipo ||
            elemento?.descripcion ||
            elemento?.nombre_tipo ||
            elemento?.nombre_solicitud ||
            elemento?.nombre_motivo ||
            "No especificado"
        );
    };

    // =========================
    // RENDERIZADO
    // =========================

    return (
        <div className="pqr">
            <div className="pqr-box">
                <Header />

                {/* Indicador de progreso de los pasos del formulario */}
                {step !== 5 && <Progress step={step} />}

                {/* Barra de progreso durante el envío */}
                {loading && (
                    <div
                        className="pqr-submitting"
                        role="status"
                        aria-live="polite"
                    >
                        <div className="pqr-submitting-header">
                            <span className="pqr-spinner" aria-hidden="true" />

                            <div>
                                <strong>Enviando tu solicitud</strong>
                                <p>
                                    Estamos registrando tu PQR. No cierres esta
                                    ventana.
                                </p>
                            </div>
                        </div>

                        <div className="pqr-progress-track">
                            <div className="pqr-progress-bar" />
                        </div>
                    </div>
                )}

                {/* PASO 1: DATOS PERSONALES */}
                {step === 1 && (
                    <StepOne
                        form={form}
                        set={set}
                        tiposId={tiposId}
                        errors={errors}
                        touched={touched}
                        setStep={setStep}
                    />
                )}

                {/* PASO 2: VERIFICACIÓN DEL CORREO */}
                {step === 2 && (
                    <StepTwo
                        form={form}
                        set={set}
                        errors={errors}
                        touched={touched}
                        mensajeCodigo={mensajeCodigo}
                        codigo={codigo}
                        setCodigo={setCodigo}
                        correoVerificado={correoVerificado}
                        enviandoCodigo={enviandoCodigo}
                        reenviarCodigo={reenviarCodigo}
                        verificarCodigoCorreo={verificarCodigoCorreo}
                        verificandoCodigo={verificandoCodigo}
                        setStep={setStep}
                    />
                )}

                {/* PASO 3: DILIGENCIAR LA PQR */}
                {step === 3 && (
                    <StepThree
                        form={form}
                        set={set}
                        tipos={tipos}
                        solicitudes={solicitudes}
                        motivos={motivos}
                        handleTipo={handleTipo}
                        handleSolicitud={handleSolicitud}
                        errors={errors}
                        touched={touched}
                        file={file}
                        setFile={setFile}
                        fileError={fileError}
                        setFileError={setFileError}
                        setStep={setStep}
                        irARevision={irARevision}
                    />
                )}

                {/* PASO 4: REVISAR LA SOLICITUD */}
                {step === 4 && (
                    <StepFour
                        form={form}
                        tipos={tipos}
                        solicitudes={solicitudes}
                        motivos={motivos}
                        tiposId={tiposId}
                        getTipoIdNombre={getTipoIdNombre}
                        getNombre={getNombre}
                        submit={submit}
                        loading={loading}
                        setStep={setStep}
                    />
                )}

                {/* PASO 5: CONFIRMACIÓN */}
                {step === 5 && <Success radicado={radicado} />}
            </div>
        </div>
    );
}
