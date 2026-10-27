import Input from "./Input";
import Select from "./Select";

export default function StepOne({
    form,
    set,
    tiposId,
    errors,
    touched,
    setStep
}) {
    const puedeContinuar =
        form.nombre?.trim() &&
        form.tipo_identificacion &&
        form.documento &&
        form.telefono &&
        !errors.nombre &&
        !errors.tipo_identificacion &&
        !errors.documento &&
        !errors.telefono;

    return (
        <>
            <div className="pqr-step-heading">
                <h3>Datos personales</h3>
                <p>
                    Comencemos con tus datos para identificar tu solicitud.
                </p>
            </div>

            <Input
                label="Nombre completo"
                required
                placeholder="Ingresa tu nombre y apellidos"
                value={form.nombre}
                onChange={(e) =>
                    set(
                        "nombre",
                        e.target.value.replace(
                            /[^A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]/g,
                            ""
                        )
                    )
                }
                error={errors.nombre}
                touched={touched.nombre}
                autoComplete="name"
            />

            <Select
                label="Tipo de documento"
                required
                value={form.tipo_identificacion}
                onChange={(e) =>
                    set("tipo_identificacion", e.target.value)
                }
                error={errors.tipo_identificacion}
                touched={touched.tipo_identificacion}
            >
                <option value="">Selecciona tu documento</option>

                {tiposId.map((t) => (
                    <option
                        key={t.id_tipo_identificacion}
                        value={t.id_tipo_identificacion}
                    >
                        {t.tipo_identificacion}
                    </option>
                ))}
            </Select>

            <Input
                label="Número de documento"
                required
                placeholder="Ingresa tu número de documento"
                value={form.documento}
                inputMode="numeric"
                onChange={(e) =>
                    set(
                        "documento",
                        e.target.value.replace(/\D/g, "")
                    )
                }
                error={errors.documento}
                touched={touched.documento}
                autoComplete="off"
            />

            <Input
                label="Teléfono de contacto"
                required
                type="tel"
                placeholder="Ej. 3001234567"
                value={form.telefono}
                inputMode="numeric"
                maxLength={10}
                onChange={(e) =>
                    set(
                        "telefono",
                        e.target.value.replace(/\D/g, "").slice(0, 10)
                    )
                }
                error={errors.telefono}
                touched={touched.telefono}
                autoComplete="tel"
            />

            <div className="pqr-actions">
                <button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={!puedeContinuar}
                >
                    Continuar
                </button>
            </div>
        </>
    );
}