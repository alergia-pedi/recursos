// ======================================================
// TRATAMIENTO DE MANTENIMIENTO
// Lee las opciones desde js/treatment-catalog.js
// ======================================================

document.addEventListener("DOMContentLoaded", function () {
    const container = document.getElementById("treatmentContainer");
    const catalog = window.TREATMENT_CATALOG;

    if (!container) {
        console.error("No se encontró el elemento #treatmentContainer.");
        return;
    }
    if (!catalog || typeof catalog !== "object") {
        container.innerHTML = '<div class="alert alert-danger">No se ha podido cargar el catálogo de tratamientos. Compruebe que treatment-catalog.js se carga antes que treatment.js.</div>';
        console.error("No se encontró window.TREATMENT_CATALOG.");
        return;
    }

    container.innerHTML = `
        <div class="row g-3">
            <div class="col-md-4">
                <label for="treatmentMedication" class="form-label">Medicamento</label>
                <select id="treatmentMedication" class="form-select">
                    <option value="">Seleccione medicamento</option>
                </select>
            </div>
            <div class="col-md-4">
                <label for="treatmentDevice" class="form-label">Dispositivo</label>
                <select id="treatmentDevice" class="form-select" disabled>
                    <option value="">Seleccione dispositivo</option>
                </select>
            </div>
            <div class="col-md-4">
                <label for="treatmentStrength" class="form-label">Concentración</label>
                <select id="treatmentStrength" class="form-select" disabled>
                    <option value="">Seleccione concentración</option>
                </select>
            </div>
            <div class="col-md-6">
                <label for="treatmentDose" class="form-label">Dosis</label>
                <select id="treatmentDose" class="form-select" disabled>
                    <option value="">Seleccione dosis</option>
                </select>
            </div>
            <div class="col-md-6">
                <label for="treatmentFrequency" class="form-label">Frecuencia</label>
                <select id="treatmentFrequency" class="form-select" disabled>
                    <option value="">Seleccione frecuencia</option>
                </select>
            </div>
        </div>
        <div class="alert alert-light border mt-4 mb-0" aria-live="polite">
            <div class="fw-semibold mb-1">Tratamiento seleccionado</div>
            <div id="treatmentSummaryText">Complete los campos anteriores.</div>
        </div>
    `;

    const medicationSelect = document.getElementById("treatmentMedication");
    const deviceSelect = document.getElementById("treatmentDevice");
    const strengthSelect = document.getElementById("treatmentStrength");
    const doseSelect = document.getElementById("treatmentDose");
    const frequencySelect = document.getElementById("treatmentFrequency");
    const summaryText = document.getElementById("treatmentSummaryText");

    Object.keys(catalog).forEach(name => addOption(medicationSelect, name, name));

    medicationSelect.addEventListener("change", function () {
        resetSelect(deviceSelect, "Seleccione dispositivo");
        resetSelect(strengthSelect, "Seleccione concentración");
        resetSelect(doseSelect, "Seleccione dosis");
        resetSelect(frequencySelect, "Seleccione frecuencia");

        const medication = catalog[this.value];
        if (!medication) {
            updateSummary();
            return;
        }
        Object.keys(medication).forEach(device => addOption(deviceSelect, device, device));
        deviceSelect.disabled = false;
        updateSummary();
    });

    deviceSelect.addEventListener("change", function () {
        resetSelect(strengthSelect, "Seleccione concentración");
        resetSelect(doseSelect, "Seleccione dosis");
        resetSelect(frequencySelect, "Seleccione frecuencia");

        const strengths = catalog[medicationSelect.value]?.[this.value];
        if (!strengths) {
            updateSummary();
            return;
        }
        Object.keys(strengths).forEach(strength => addOption(strengthSelect, strength, strength));
        strengthSelect.disabled = false;
        updateSummary();
    });

    strengthSelect.addEventListener("change", function () {
        resetSelect(doseSelect, "Seleccione dosis");
        resetSelect(frequencySelect, "Seleccione frecuencia");

        const config = getSelectedConfig();
        if (!config) {
            updateSummary();
            return;
        }
        (config.doses || []).forEach(item => addOption(doseSelect, item.value, item.label));
        doseSelect.disabled = !(config.doses && config.doses.length);
        updateSummary();
    });

    doseSelect.addEventListener("change", function () {
        resetSelect(frequencySelect, "Seleccione frecuencia");
        const config = getSelectedConfig();
        if (!config || !this.value) {
            updateSummary();
            return;
        }
        (config.frequencies || []).forEach(item => addOption(frequencySelect, item.value, item.label));
        frequencySelect.disabled = !(config.frequencies && config.frequencies.length);
        updateSummary();
    });

    frequencySelect.addEventListener("change", updateSummary);

    function getSelectedConfig() {
        return catalog[medicationSelect.value]?.[deviceSelect.value]?.[strengthSelect.value] || null;
    }

    function addOption(select, value, label) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        select.appendChild(option);
    }

    function resetSelect(select, placeholder) {
        select.replaceChildren();
        addOption(select, "", placeholder);
        select.disabled = true;
    }

    function getSelectedLabel(select) {
        return select.selectedOptions[0]?.textContent || "";
    }

    function updateSummary() {
        const complete = medicationSelect.value && deviceSelect.value && strengthSelect.value && doseSelect.value && frequencySelect.value;
        if (!complete) {
            summaryText.textContent = "Complete los campos anteriores.";
            window.selectedAsthmaTreatment = null;
            return;
        }

        const selected = {
            medication: getSelectedLabel(medicationSelect),
            device: getSelectedLabel(deviceSelect),
            strength: getSelectedLabel(strengthSelect),
            dose: getSelectedLabel(doseSelect),
            frequency: getSelectedLabel(frequencySelect)
        };
        summaryText.textContent = `${selected.medication} · ${selected.device} · ${selected.strength} · ${selected.dose} · ${selected.frequency}`;
        // Disponible para que report.js pueda incorporarlo al informe.
        window.selectedAsthmaTreatment = selected;
    }
});
