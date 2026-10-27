export default function StepThree({
    form,
    tipos,
    solicitudes,
    motivos,
    tiposId,
    getNombre,
    getTipoIdNombre,
    submit,
    loading,
    setStep
}) {
    return (
        <>
            <div className="pqr-step-heading">
                <h3>Revisa tu solicitud</h3>
                <p>
                    Verifica que la información sea correcta antes de
                    radicar tu PQR.
                </p>
            </div>

            <div className="pqr-resume">
                <p>
                    <b>Nombre:</b> {form.nombre}
                </p>

                <p>
                    <b>Tipo de identificación:</b>{" "}
                    {getTipoIdNombre(form.tipo_identificacion)}
                </p>

                <p>
                    <b>Documento:</b> {form.documento}
                </p>

                <p>
                    <b>Correo:</b> {form.correo}
                </p>

                <p>
                    <b>Teléfono:</b> {form.telefono}
                </p>

                <p>
                    <b>Tipo de PQR:</b> {getNombre(tipos, form.tipo)}
                </p>

                <p>
                    <b>Solicitud:</b> {getNombre(solicitudes, form.area)}
                </p>

                <p>
                    <b>Motivo:</b> {getNombre(motivos, form.motivo)}
                </p>

                <p>
                    <b>Asunto:</b> {form.asunto}
                </p>

                <p>
                    <b>Descripción:</b> {form.descripcion}
                </p>
            </div>

            {loading && (
                <div
                    className="pqr-send-progress"
                    role="status"
                    aria-live="polite"
                >
                    <div className="pqr-send-progress-header">
                        <span>Enviando tu solicitud...</span>
                        <span className="pqr-spinner" aria-hidden="true" />
                    </div>

                    <div
                        className="pqr-progress-track"
                        role="progressbar"
                        aria-label="Enviando solicitud PQR"
                        aria-valuetext="Envío en curso"
                    >
                        <div className="pqr-progress-bar" />
                    </div>

                    <small>
                        Estamos registrando tu PQR. Por favor, no cierres
                        esta ventana ni pulses nuevamente el botón.
                    </small>
                </div>
            )}

            <div className="pqr-actions">
                <button
                    type="button"
                    className="pqr-secondary"
                    onClick={() => setStep(2)}
                    disabled={loading}
                >
                    Atrás
                </button>

                <button
                    type="button"
                    onClick={submit}
                    disabled={loading}
                >
                    {loading ? "Enviando..." : "Enviar solicitud"}
                </button>
            </div>
        </>
    );
}