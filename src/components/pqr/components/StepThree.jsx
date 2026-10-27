import Input from "./Input";
import Select from "./Select";

export default function StepThree({
    form,
    set,
    tipos,
    solicitudes,
    motivos,
    handleTipo,
    handleSolicitud,
    errors,
    touched,
    file,
    setFile,
    fileError,
    setFileError,
    irARevision,
    setStep
}) {
    const obtenerId = (item) =>
        item?.id ??
        item?.id_tipo ??
        item?.id_tipo_pqr ??
        item?.id_solicitud ??
        item?.id_motivo ??
        item?.id_area ??
        item?.id_tipo_solicitud ??
        item?.id_motivo_pqr ??
        "";

    const obtenerNombre = (item) =>
        item?.nombre ??
        item?.nombre_tipo ??
        item?.nombre_solicitud ??
        item?.nombre_motivo ??
        item?.descripcion ??
        item?.tipo ??
        "";

    const manejarArchivo = (e) => {
        const archivo = e.target.files?.[0];

        if (!archivo) {
            setFile(null);
            setFileError("");
            return;
        }

        const tiposPermitidos = [
            "application/pdf",
            "image/jpeg",
            "image/png"
        ];

        const extensionesPermitidas = /\.(pdf|jpe?g|png)$/i;
        const tipoValido =
            tiposPermitidos.includes(archivo.type) ||
            extensionesPermitidas.test(archivo.name);

        if (!tipoValido) {
            setFile(null);
            setFileError(
                "El archivo debe estar en formato PDF, JPG o PNG."
            );
            e.target.value = "";
            return;
        }

        if (archivo.size > 10 * 1024 * 1024) {
            setFile(null);
            setFileError("El archivo no puede superar los 10 MB.");
            e.target.value = "";
            return;
        }

        setFile(archivo);
        setFileError("");
    };

    return (
        <div className="pqr-form-step">
            <div className="pqr-section-title">
                <h3>Información de la solicitud</h3>
                <p>
                    Cuéntanos qué tipo de solicitud deseas registrar
                    y describe detalladamente tu caso.
                </p>
            </div>

            <div className="pqr-form-grid">
                <Select
                    label="Tipo de PQR"
                    required
                    value={form.tipo}
                    onChange={(e) => handleTipo(e.target.value)}
                    error={errors.tipo}
                    touched={touched.tipo}
                >
                    <option value="">Selecciona una opción</option>

                    {tipos.map((item, index) => (
                        <option
                            key={obtenerId(item) || index}
                            value={obtenerId(item)}
                        >
                            {obtenerNombre(item)}
                        </option>
                    ))}
                </Select>

                <Select
                    label="Tipo de solicitud"
                    required
                    value={form.area}
                    onChange={(e) =>
                        handleSolicitud(e.target.value)
                    }
                    error={errors.area}
                    touched={touched.area}
                >
                    <option value="">Selecciona una opción</option>

                    {solicitudes.map((item, index) => (
                        <option
                            key={obtenerId(item) || index}
                            value={obtenerId(item)}
                        >
                            {obtenerNombre(item)}
                        </option>
                    ))}
                </Select>

                <Select
                    label="Motivo"
                    required
                    value={form.motivo}
                    onChange={(e) => set("motivo", e.target.value)}
                    error={errors.motivo}
                    touched={touched.motivo}
                >
                    <option value="">Selecciona un motivo</option>

                    {motivos.map((item, index) => (
                        <option
                            key={obtenerId(item) || index}
                            value={obtenerId(item)}
                        >
                            {obtenerNombre(item)}
                        </option>
                    ))}
                </Select>

                <Input
                    label="Asunto"
                    required
                    value={form.asunto}
                    placeholder="Escribe el asunto de tu solicitud"
                    onChange={(e) => set("asunto", e.target.value)}
                    onBlur={() => set("asunto", form.asunto)}
                    error={errors.asunto}
                    touched={touched.asunto}
                    maxLength={150}
                />
            </div>

            <div className="pqr-field">
                <label>
                    Descripción <span>*</span>
                </label>

                <textarea
                    value={form.descripcion}
                    onChange={(e) =>
                        set("descripcion", e.target.value)
                    }
                    placeholder="Describe detalladamente tu petición, queja o reclamo..."
                    rows={5}
                    maxLength={3000}
                    className={
                        touched.descripcion
                            ? errors.descripcion
                                ? "input-error"
                                : "input-success"
                            : ""
                    }
                />

                {touched.descripcion && errors.descripcion && (
                    <small className="error-text">
                        {errors.descripcion}
                    </small>
                )}

                <small>
                    {form.descripcion.length}/3000 caracteres
                </small>
            </div>

            <div className="pqr-field">
                <label>Documento adjunto (opcional)</label>

                <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={manejarArchivo}
                />

                <small>
                    Formatos permitidos: PDF, JPG y PNG. Máximo 10 MB.
                </small>

                {file && (
                    <p className="pqr-file-name">
                        Archivo seleccionado: {file.name}
                    </p>
                )}

                {fileError && (
                    <small className="error-text">
                        {fileError}
                    </small>
                )}
            </div>

            <div className="pqr-actions">
                <button
                    type="button"
                    className="pqr-secondary"
                    onClick={() => setStep(2)}
                >
                    Atrás
                </button>

                <button
                    type="button"
                    onClick={irARevision}
                >
                    Continuar a la revisión
                </button>
            </div>
        </div>
    );
}