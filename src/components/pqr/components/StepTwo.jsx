import { useState } from "react";
import Input from "./Input";

export default function StepTwo({
    form,
    set,
    errors,
    touched,
    mensajeCodigo,
    codigo,
    setCodigo,
    correoVerificado,
    enviandoCodigo,
    reenviarCodigo,
    verificarCodigoCorreo,
    verificandoCodigo,
    setStep
}) {
    const [errorCodigo, setErrorCodigo] = useState("");

    const handleVerificar = async () => {
        if (!codigo || codigo.length !== 6) {
            setErrorCodigo("Ingresa el código completo de 6 dígitos.");
            return;
        }

        setErrorCodigo("");

        try {
            await verificarCodigoCorreo(codigo);
        } catch {
            setErrorCodigo("No fue posible verificar el código. Inténtalo nuevamente.");
        }
    };

    const handleCodigoChange = (valor) => {
        setCodigo(valor.replace(/\D/g, "").slice(0, 6));
        setErrorCodigo("");
    };

    return (
        <div className="pqr-step-two">
            <div className="correo-info">
                <h3>Verifica tu correo electrónico</h3>

                <p>
                    Necesitamos confirmar tu correo para enviarte el número
                    de radicado y la información de tu solicitud.
                </p>
            </div>

            <Input
                label="Correo electrónico"
                required
                type="email"
                placeholder="correo@ejemplo.com"
                value={form.correo}
                onChange={(e) => set("correo", e.target.value.trim())}
                error={errors.correo}
                touched={touched.correo}
                disabled={correoVerificado}
            />

            {!correoVerificado && (
                <div className="correo-verificacion">
                    {!mensajeCodigo ? (
                        <p className="correo-ayuda">
                            Ingresa tu correo electrónico para recibir
                            el código de verificación.
                        </p>
                    ) : (
                        <div className="correo-info enviado">
                            <strong>Código enviado</strong>
                            <p>
                                Revisa tu bandeja de entrada y la carpeta
                                de correo no deseado (SPAM).
                            </p>
                        </div>
                    )}

                    {enviandoCodigo && (
                        <p className="correo-cargando" role="status">
                            Enviando código...
                        </p>
                    )}

                    <Input
                        label="Código de verificación"
                        required
                        placeholder="Ingresa los 6 dígitos"
                        value={codigo}
                        onChange={(e) => handleCodigoChange(e.target.value)}
                        inputMode="numeric"
                        maxLength={6}
                        error={errorCodigo}
                        touched={Boolean(errorCodigo)}
                    />

                    <div className="pqr-actions pqr-verificacion-actions">
                        <button
                            type="button"
                            onClick={handleVerificar}
                            disabled={
                                verificandoCodigo ||
                                codigo.length !== 6 ||
                                !form.correo
                            }
                        >
                            {verificandoCodigo
                                ? "Verificando..."
                                : "Verificar correo"}
                        </button>

                        <button
                            type="button"
                            className="pqr-secondary"
                            onClick={reenviarCodigo}
                            disabled={enviandoCodigo || !form.correo}
                        >
                            {enviandoCodigo
                                ? "Enviando..."
                                : "Enviar otro código"}
                        </button>
                    </div>
                </div>
            )}

            {correoVerificado && (
                <div className="correo-ok" role="status">
                    <strong>✓ Correo verificado correctamente</strong>
                    <p>
                        Tu correo electrónico ha sido confirmado.
                        Ya puedes continuar con tu solicitud.
                    </p>
                </div>
            )}

            <div className="pqr-actions">
                <button
                    type="button"
                    className="pqr-secondary"
                    onClick={() => setStep(1)}
                >
                    Atrás
                </button>

                <button
                    type="button"
                    onClick={() => setStep(3)}
                    disabled={!correoVerificado}
                >
                    Continuar
                </button>
            </div>
        </div>
    );
}