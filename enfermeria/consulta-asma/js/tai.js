// ======================================================
// TAI - TEST DE ADHESIÓN A LOS INHALADORES
// Ítems 1-10: paciente
// Ítems 11-12: profesional sanitario
// ======================================================

document.addEventListener("DOMContentLoaded", function () {

    const taiContainer =
        document.getElementById("taiContainer");

    if (!taiContainer) {
        console.error("No se encontró taiContainer.");
        return;
    }

    loadTAI();

    // Traduce únicamente los resultados; preguntas y respuestas siguen en castellano.
    function taiResultText(spanishText, catalanText) {
        return window.APP_LANGUAGE === "ca" ? catalanText : spanishText;
    }



    // ==================================================
    // CARGAR TAI
    // ==================================================

    function loadTAI() {

        taiContainer.innerHTML = `

            <div class="tai-intro">

                <p>
                    Este cuestionario está diseñado para valorar
                    las dificultades para seguir el tratamiento
                    con inhaladores.
                </p>

                <p class="fw-bold">
                    Seleccione la respuesta que mejor describa
                    la experiencia del paciente.
                </p>

            </div>


            <!-- ==========================================
                 PROGRESO PACIENTE
                 ========================================== -->

            <div class="tai-progress-container">

                <div class="tai-progress-header">

                    <span class="tai-progress-label">
                        Cuestionario del paciente
                    </span>

                    <span
                        id="taiProgressCounter"
                        class="tai-progress-counter">

                        0 de 10

                    </span>

                </div>

                <div class="tai-progress">

                    <div
                        id="taiProgressBar"
                        class="tai-progress-bar">

                    </div>

                </div>

            </div>


            <!-- ==========================================
                 ÍTEMS 1-10
                 ========================================== -->

            <div id="taiPatientQuestions">


                ${createTAIQuestion(
                    1,
                    "En los últimos 7 días, ¿cuántas veces olvidó tomar sus inhaladores habituales?",
                    [
                        ["1", "Todas"],
                        ["2", "Más de la mitad"],
                        ["3", "Aprox. la mitad"],
                        ["4", "Menos de la mitad"],
                        ["5", "Ninguna"]
                    ]
                )}


                ${createTAIQuestion(
                    2,
                    "Se olvida de tomar los inhaladores:",
                    [
                        ["1", "Siempre"],
                        ["2", "Casi siempre"],
                        ["3", "A veces"],
                        ["4", "Casi nunca"],
                        ["5", "Nunca"]
                    ]
                )}


                ${createTAIQuestion(
                    3,
                    "Cuando se encuentra bien de su enfermedad, deja de tomar sus inhaladores:",
                    [
                        ["1", "Siempre"],
                        ["2", "Casi siempre"],
                        ["3", "A veces"],
                        ["4", "Casi nunca"],
                        ["5", "Nunca"]
                    ]
                )}


                ${createTAIQuestion(
                    4,
                    "Cuando está de vacaciones o de fin de semana, deja de tomar sus inhaladores:",
                    [
                        ["1", "Siempre"],
                        ["2", "Casi siempre"],
                        ["3", "A veces"],
                        ["4", "Casi nunca"],
                        ["5", "Nunca"]
                    ]
                )}


                ${createTAIQuestion(
                    5,
                    "Cuando está nervioso/a o triste, deja de tomar sus inhaladores:",
                    [
                        ["1", "Siempre"],
                        ["2", "Casi siempre"],
                        ["3", "A veces"],
                        ["4", "Casi nunca"],
                        ["5", "Nunca"]
                    ]
                )}


                ${createTAIQuestion(
                    6,
                    "Deja de tomar sus inhaladores por miedo a posibles efectos secundarios:",
                    [
                        ["1", "Siempre"],
                        ["2", "Casi siempre"],
                        ["3", "A veces"],
                        ["4", "Casi nunca"],
                        ["5", "Nunca"]
                    ]
                )}


                ${createTAIQuestion(
                    7,
                    "Deja de tomar sus inhaladores por considerar que son de poca ayuda para tratar su enfermedad:",
                    [
                        ["1", "Siempre"],
                        ["2", "Casi siempre"],
                        ["3", "A veces"],
                        ["4", "Casi nunca"],
                        ["5", "Nunca"]
                    ]
                )}


                ${createTAIQuestion(
                    8,
                    "Toma menos inhalaciones de las que su médico le prescribió:",
                    [
                        ["1", "Siempre"],
                        ["2", "Casi siempre"],
                        ["3", "A veces"],
                        ["4", "Casi nunca"],
                        ["5", "Nunca"]
                    ]
                )}


                ${createTAIQuestion(
                    9,
                    "Deja de tomar sus inhaladores porque considera que interfieren con su vida cotidiana o laboral:",
                    [
                        ["1", "Siempre"],
                        ["2", "Casi siempre"],
                        ["3", "A veces"],
                        ["4", "Casi nunca"],
                        ["5", "Nunca"]
                    ]
                )}


                ${createTAIQuestion(
                    10,
                    "Deja de tomar sus inhaladores porque tiene dificultad para pagarlos:",
                    [
                        ["1", "Siempre"],
                        ["2", "Casi siempre"],
                        ["3", "A veces"],
                        ["4", "Casi nunca"],
                        ["5", "Nunca"]
                    ]
                )}

            </div>


            <!-- ==========================================
                 RESULTADO TAI 10
                 ========================================== -->

            <div class="tai-score-box">

                <div>

                    <span class="tai-score-label">
                        Puntuación TAI 1-10
                    </span>

                    <span
                        id="taiScore"
                        class="tai-score-number">

                        --

                    </span>

                    <span class="tai-score-max">
                        / 50
                    </span>

                </div>

                <div
                    id="taiLevel"
                    class="tai-level">

                    Pendiente

                </div>

            </div>


            <!-- ==========================================
                 SEPARACIÓN PROFESIONAL
                 ========================================== -->

            <div class="tai-professional-section">

                <div class="tai-professional-header">

                    <div>

                        <h5 class="mb-1">
                            Valoración del profesional sanitario
                        </h5>

                        <p class="mb-0">
                            Complete los siguientes dos ítems
                            según la historia clínica y la comprobación
                            de la técnica inhalatoria.
                        </p>

                    </div>

                </div>


                <!-- ÍTEM 11 -->

                ${createProfessionalQuestion(
                    11,
                    "¿Conoce o recuerda el paciente la pauta (dosis y frecuencia) que se le prescribió?",
                    [
                        ["1", "No"],
                        ["2", "Sí"]
                    ]
                )}


                <!-- ÍTEM 12 -->

                ${createProfessionalQuestion(
                    12,
                    "La técnica de inhalación del dispositivo del paciente es:",
                    [
                        ["1", "Con errores críticos"],
                        ["2", "Sin errores críticos o correcta"]
                    ]
                )}


                <!-- RESULTADO 11-12 -->

                <div class="tai-professional-result">

                    <div>

                        <span class="tai-score-label">
                            Puntuación 11-12
                        </span>

                        <span
                            id="taiProfessionalScore"
                            class="tai-score-number">

                            --

                        </span>

                        <span class="tai-score-max">
                            / 4
                        </span>

                    </div>

                    <div
                        id="taiPattern"
                        class="tai-pattern">

                        Pendiente

                    </div>

                </div>

            </div>


            <!-- ==========================================
                 PATRONES
                 ========================================== -->

            <div
                id="taiPatterns"
                class="tai-patterns">

                <h5>
                    Valoración del tipo de incumplimiento
                </h5>

                <div class="tai-pattern-grid">

                    <div
                        id="taiErratic"
                        class="tai-pattern-card">

                        <strong>
                            ERRÁTICO
                        </strong>

                        <span>
                            Ítems 1-5
                        </span>

                        <span class="tai-pattern-result">
                            Pendiente
                        </span>

                    </div>


                    <div
                        id="taiDeliberate"
                        class="tai-pattern-card">

                        <strong>
                            DELIBERADO
                        </strong>

                        <span>
                            Ítems 6-10
                        </span>

                        <span class="tai-pattern-result">
                            Pendiente
                        </span>

                    </div>


                    <div
                        id="taiUnconscious"
                        class="tai-pattern-card">

                        <strong>
                            INCONSCIENTE
                        </strong>

                        <span>
                            Ítems 11-12
                        </span>

                        <span class="tai-pattern-result">
                            Pendiente
                        </span>

                    </div>

                </div>

            </div>

        `;


        // Activar preguntas del paciente
        taiContainer
            .querySelectorAll(".tai-patient-input")
            .forEach(function (input) {

                input.addEventListener(
                    "change",
                    calculateTAI
                );

            });


        // Activar preguntas profesionales
        taiContainer
            .querySelectorAll(".tai-professional-input")
            .forEach(function (input) {

                input.addEventListener(
                    "change",
                    calculateProfessionalTAI
                );

            });

    }


    // ==================================================
    // CREAR PREGUNTA PACIENTE
    // ==================================================

    function createTAIQuestion(number, question, options) {

        let optionsHTML = "";

        options.forEach(function (option) {

            optionsHTML += `

                <label class="tai-option">

                    <input
                        type="radio"
                        class="tai-patient-input"
                        name="tai${number}"
                        value="${option[0]}"
                    >

                    <span class="tai-option-score">
                        ${option[0]}
                    </span>

                    <span class="tai-option-text">
                        ${option[1]}
                    </span>

                </label>

            `;

        });


        return `

            <div class="tai-question">

                <div class="tai-question-number">
                    ${number}
                </div>

                <div class="tai-question-content">

                    <p class="tai-question-title">
                        ${question}
                    </p>

                    <div class="tai-options">
                        ${optionsHTML}
                    </div>

                </div>

            </div>

        `;
    }


    // ==================================================
    // CREAR PREGUNTA PROFESIONAL
    // ==================================================

    function createProfessionalQuestion(
        number,
        question,
        options
    ) {

        let optionsHTML = "";

        options.forEach(function (option) {

            optionsHTML += `

                <label class="tai-option professional-option">

                    <input
                        type="radio"
                        class="tai-professional-input"
                        name="tai${number}"
                        value="${option[0]}"
                    >

                    <span class="tai-option-score">
                        ${option[0]}
                    </span>

                    <span class="tai-option-text">
                        ${option[1]}
                    </span>

                </label>

            `;

        });


        return `

            <div class="tai-question professional-question">

                <div class="tai-question-number">
                    ${number}
                </div>

                <div class="tai-question-content">

                    <p class="tai-question-title">
                        ${question}
                    </p>

                    <div class="tai-options tai-options-professional">

                        ${optionsHTML}

                    </div>

                </div>

            </div>

        `;
    }


    // ==================================================
    // CALCULAR TAI 1-10
    // ==================================================

    function calculateTAI() {

        let total = 0;
        let answered = 0;

        for (let i = 1; i <= 10; i++) {

            const selected =
                taiContainer.querySelector(
                    `input[name="tai${i}"]:checked`
                );

            if (selected) {

                total += Number(selected.value);

                answered++;

            }

        }


        // Actualizar progreso
        updateTAIProgress(answered, 10);


        // Puntuación
        document.getElementById(
            "taiScore"
        ).textContent = total;
        document.getElementById("taiSummaryScore").textContent = total;


        // Todavía incompleto
        if (answered < 10) {

            document.getElementById(
                "taiLevel"
            ).innerHTML = `
                <span class="text-secondary">
                    ${answered}/10 preguntas contestadas
                </span>
            `;
            
 // Actualizar también el resumen inferior
    document.getElementById("taiSummaryLevel").textContent =
        document.getElementById("taiLevel").textContent.trim();
            updatePatterns();

            return;
        }


        // Interpretación
        if (total === 50) {

            document.getElementById(
                "taiLevel"
            ).innerHTML = `
                <span class="tai-level-badge tai-level-good">
                    ${taiResultText("Buena adhesión", "Bona adhesió")}
                </span>
            `;

        } else if (total >= 46) {

            document.getElementById(
              "taiLevel"
            ).innerHTML = `
                <span class="tai-level-badge tai-level-intermediate">
                    ${taiResultText("Adhesión intermedia", "Adhesió intermèdia")}
                </span>
            `;

        } else {

            document.getElementById(
                "taiLevel"
            ).innerHTML = `
                <span class="tai-level-badge tai-level-bad">
                    ${taiResultText("Mala adhesión", "Mala adhesió")}
                </span>
            `;

        }

        }

// Actualizar también el resumen inferior
document.getElementById("taiSummaryLevel").textContent =
    document.getElementById("taiLevel").textContent.trim();

updatePatterns();
        
        updatePatterns();
    }


    // ==================================================
    // CALCULAR ÍTEMS 11-12
    // ==================================================

    function calculateProfessionalTAI() {

        const item11 =
            taiContainer.querySelector(
                'input[name="tai11"]:checked'
            );

        const item12 =
            taiContainer.querySelector(
                'input[name="tai12"]:checked'
            );


        let total = 0;


        if (item11) {
            total += Number(item11.value);
        }

        if (item12) {
            total += Number(item12.value);
        }


        const scoreElement =
            document.getElementById(
                "taiProfessionalScore"
            );


        scoreElement.textContent =
            (item11 && item12) ? total : "--";


        updatePatterns();
    }


    // ==================================================
    // ACTUALIZAR PROGRESO
    // ==================================================

    function updateTAIProgress(
        answered,
        totalQuestions
    ) {

        const counter =
            document.getElementById(
                "taiProgressCounter"
            );

        const progressBar =
            document.getElementById(
                "taiProgressBar"
            );


        if (!counter || !progressBar) {
            return;
        }


        counter.textContent =
            `${answered} de ${totalQuestions}`;


        const percentage =
            (answered / totalQuestions) * 100;


        progressBar.style.width =
            `${percentage}%`;
    }


    // ==================================================
    // ACTUALIZAR PATRONES
    // ==================================================

    function updatePatterns() {

        let erraticTotal = 0;
        let erraticAnswered = 0;

        let deliberateTotal = 0;
        let deliberateAnswered = 0;


        // Ítems 1-5
        for (let i = 1; i <= 5; i++) {

            const selected =
                taiContainer.querySelector(
                    `input[name="tai${i}"]:checked`
                );

            if (selected) {

                erraticTotal += Number(selected.value);
                erraticAnswered++;

            }

        }


        // Ítems 6-10
        for (let i = 6; i <= 10; i++) {

            const selected =
                taiContainer.querySelector(
                    `input[name="tai${i}"]:checked`
                );

            if (selected) {

                deliberateTotal += Number(selected.value);
                deliberateAnswered++;

            }

        }


        // Ítems 11-12
        const item11 =
            taiContainer.querySelector(
                'input[name="tai11"]:checked'
            );

        const item12 =
            taiContainer.querySelector(
                'input[name="tai12"]:checked'
            );


        const professionalAnswered =
            (item11 ? 1 : 0) +
            (item12 ? 1 : 0);


        const professionalTotal =
            (item11 ? Number(item11.value) : 0) +
            (item12 ? Number(item12.value) : 0);


        // ----------------------------------------------
        // ERRÁTICO
        // ----------------------------------------------

        const erraticElement =
            document.getElementById("taiErratic")
                .querySelector(".tai-pattern-result");


        if (erraticAnswered === 5) {

            const erraticCard =
            document.getElementById("taiErratic");


        if (erraticTotal < 25) {

            erraticElement.textContent =
                taiResultText("Incumplimiento presente", "Incompliment present");

            erraticElement.className =
                "tai-pattern-result pattern-negative";

            erraticCard.classList.add("pattern-active");
            erraticCard.classList.remove("pattern-clear");

        } else {

            erraticElement.textContent =
                taiResultText("No identificado", "No identificat");

            erraticElement.className =
                "tai-pattern-result pattern-positive";

            erraticCard.classList.add("pattern-clear");
            erraticCard.classList.remove("pattern-active");

        }

        } else {

            erraticElement.textContent =
                `${erraticAnswered}/5 contestados`;

            erraticElement.className =
                "tai-pattern-result";

        }


        // ----------------------------------------------
        // DELIBERADO
        // ----------------------------------------------

        const deliberateElement =
            document.getElementById("taiDeliberate")
                .querySelector(".tai-pattern-result");


        if (deliberateAnswered === 5) {

            const deliberateCard =
                document.getElementById("taiDeliberate");


        if (deliberateTotal < 25) {

            deliberateElement.textContent =
                taiResultText("Incumplimiento presente", "Incompliment present");

            deliberateElement.className =
                "tai-pattern-result pattern-negative";

            deliberateCard.classList.add("pattern-active");
            deliberateCard.classList.remove("pattern-clear");

        } else {

            deliberateElement.textContent =
                taiResultText("No identificado", "No identificat");

            deliberateElement.className =
                "tai-pattern-result pattern-positive";

            deliberateCard.classList.add("pattern-clear");
            deliberateCard.classList.remove("pattern-active");

        }

        } else {

            deliberateElement.textContent =
                `${deliberateAnswered}/5 contestados`;

            deliberateElement.className =
                "tai-pattern-result";

        }


        // ----------------------------------------------
        // INCONSCIENTE
        // ----------------------------------------------

        const unconsciousElement =
            document.getElementById("taiUnconscious")
                .querySelector(".tai-pattern-result");


        if (professionalAnswered === 2) {

            const unconsciousCard =
                document.getElementById("taiUnconscious");


        if (professionalTotal < 4) {

            unconsciousElement.textContent =
                taiResultText("Incumplimiento presente", "Incompliment present");

            unconsciousElement.className =
                "tai-pattern-result pattern-negative";

            unconsciousCard.classList.add("pattern-active");
            unconsciousCard.classList.remove("pattern-clear");

        } else {

            unconsciousElement.textContent =
                taiResultText("No identificado", "No identificat");

            unconsciousElement.className =
                "tai-pattern-result pattern-positive";

            unconsciousCard.classList.add("pattern-clear");
            unconsciousCard.classList.remove("pattern-active");

        }

        } else {

            unconsciousElement.textContent =
                `${professionalAnswered}/2 contestados`;

            unconsciousElement.className =
                "tai-pattern-result";

        }


        // Resultado general
        updateGeneralPattern(
            erraticTotal,
            deliberateTotal,
            professionalTotal,
            erraticAnswered,
            deliberateAnswered,
            professionalAnswered
        );
    }


    // ==================================================
    // RESULTADO GENERAL
    // ==================================================

    function updateGeneralPattern(
        erraticTotal,
        deliberateTotal,
        professionalTotal,
        erraticAnswered,
        deliberateAnswered,
        professionalAnswered
    ) {

        const patternElement =
            document.getElementById("taiPattern");


        if (
            erraticAnswered < 5 ||
            deliberateAnswered < 5 ||
            professionalAnswered < 2
        ) {

            patternElement.innerHTML = `
                <span class="text-secondary">
                    Pendiente de completar
                </span>
            `;
            
document.getElementById("taiSummaryPattern").textContent =
    patternElement.textContent.trim();
         
            return;
        }


        const patterns = [];


        if (erraticTotal < 25) {
            patterns.push(taiResultText("Errático", "Erràtic"));
        }

        if (deliberateTotal < 25) {
            patterns.push(taiResultText("Deliberado", "Deliberat"));
        }

        if (professionalTotal < 4) {
            patterns.push(taiResultText("Inconsciente", "Inconscient"));
        }


        if (patterns.length === 0) {

            patternElement.innerHTML = `
                <span class="text-success fw-bold">
                    ${taiResultText("No se identifica un patrón de incumplimiento", "No s’identifica cap patró d’incompliment")}
                </span>
            `;

        } else {

            patternElement.innerHTML = `
                <span class="text-danger fw-bold">
                    ${patterns.join(" + ")}
                </span>
            `;

        }
        // ACTUALIZAR EL RESUMEN INFERIOR
document.getElementById("taiSummaryPattern").textContent =
    patternElement.textContent.trim();
    }

});
