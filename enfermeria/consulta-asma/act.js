// ======================================================
// ACT - ASTHMA CONTROL TEST
// ACT INFANTIL (4-11 años) / ACT ADULTO (>=12 años)
// ======================================================

document.addEventListener("DOMContentLoaded", function () {

    const ageInput = document.getElementById("age");
    const actContainer = document.getElementById("actContainer");
    const actVersion = document.getElementById("actVersion");

    // Comprobamos que los elementos necesarios existen
    if (!ageInput || !actContainer || !actVersion) {
        console.error("No se han encontrado los elementos necesarios del ACT.");
        return;
    }

    // Cuando cambia la edad
    ageInput.addEventListener("input", updateACT);


    // ==================================================
    // SELECCIONAR ACT SEGÚN EDAD
    // ==================================================

    function updateACT() {

        const age = parseInt(ageInput.value);

        resetACT();

        if (isNaN(age)) {

            actVersion.textContent = "Pendiente";

            actContainer.innerHTML = `
                <div class="alert alert-info">
                    Introduzca la edad del paciente para cargar
                    el cuestionario correspondiente.
                </div>
            `;

            return;
        }


        // Menores de 4 años
        if (age < 4) {

            actVersion.textContent = "No aplicable";

            actContainer.innerHTML = `
                <div class="alert alert-warning">
                    El ACT no está destinado a pacientes menores de 4 años.
                </div>
            `;

            return;
        }


        // 4-11 años
        if (age >= 4 && age <= 11) {

            actVersion.textContent = "ACT Infantil";

            loadChildACT();

            return;
        }


        // 12 años o más
        if (age >= 12) {

            actVersion.textContent = "ACT Adulto";

            loadAdultACT();

            return;
        }
    }


    // ==================================================
    // ACT INFANTIL
    // ==================================================

    function loadChildACT() {

        actContainer.innerHTML = `

            <div class="act-intro">
                <p class="fw-bold">
                    Deje que su hijo/a responda a estas preguntas.
                </p>
            </div>


            <!-- PROGRESO -->

            <div class="act-progress-container">

                <div class="act-progress-header">

                    <span class="act-progress-label">
                        Progreso
                    </span>

                    <span
                        id="actProgressCounter"
                        class="act-progress-counter">
                        0 de 7
                    </span>

                </div>

                <div class="act-progress">
                    <div
                        id="actProgressBar"
                        class="act-progress-bar">
                    </div>
                </div>

            </div>


            <!-- PREGUNTA 1 -->

            <div class="act-question">

                <p class="question-title">
                    1. ¿Cómo está tu asma hoy?
                </p>

                <div class="act-options act-options-4">

                    ${createOption("act1", "0", "Muy mal")}
                    ${createOption("act1", "1", "Mal")}
                    ${createOption("act1", "2", "Bien")}
                    ${createOption("act1", "3", "Muy bien")}

                </div>

            </div>


            <!-- PREGUNTA 2 -->

            <div class="act-question">

                <p class="question-title">
                    2. ¿En qué medida tu asma es un problema cuando corres,
                    haces gimnasia o practicas deporte?
                </p>

                <div class="act-options act-options-4">

                    ${createOption(
                        "act2",
                        "0",
                        "Es un gran problema, no puedo hacer lo que quiero."
                    )}

                    ${createOption(
                        "act2",
                        "1",
                        "Es un problema y no me gusta."
                    )}

                    ${createOption(
                        "act2",
                        "2",
                        "Es un pequeño problema pero no importa."
                    )}

                    ${createOption(
                        "act2",
                        "3",
                        "No es ningún problema."
                    )}

                </div>

            </div>


            <!-- PREGUNTA 3 -->

            <div class="act-question">

                <p class="question-title">
                    3. ¿Toses a causa de tu asma?
                </p>

                <div class="act-options act-options-4">

                    ${createOption("act3", "0", "Sí, siempre.")}
                    ${createOption("act3", "1", "Sí, casi siempre.")}
                    ${createOption("act3", "2", "Sí, algunas veces.")}
                    ${createOption("act3", "3", "No, nunca.")}

                </div>

            </div>


            <!-- PREGUNTA 4 -->

            <div class="act-question">

                <p class="question-title">
                    4. ¿Te despiertas por la noche a causa de tu asma?
                </p>

                <div class="act-options act-options-4">

                    ${createOption("act4", "0", "Sí, siempre.")}
                    ${createOption("act4", "1", "Sí, casi siempre.")}
                    ${createOption("act4", "2", "Sí, algunas veces.")}
                    ${createOption("act4", "3", "No, nunca.")}

                </div>

            </div>


            <!-- SEGUNDA PARTE -->

            <div class="act-section-title">
                Responda a las siguientes preguntas usted solo.
            </div>


            <!-- PREGUNTA 5 -->

            <div class="act-question">

                <p class="question-title">

                    5. En las últimas 4 semanas, ¿cuántos días tuvo
                    su hijo/a síntomas del asma durante el día?

                </p>

                <div class="act-options act-options-6">

                    ${createOption("act5", "5", "Ninguno")}
                    ${createOption("act5", "4", "1-3 días")}
                    ${createOption("act5", "3", "4-10 días")}
                    ${createOption("act5", "2", "11-18 días")}
                    ${createOption("act5", "1", "19-24 días")}
                    ${createOption("act5", "0", "Cada día")}

                </div>

            </div>


            <!-- PREGUNTA 6 -->

            <div class="act-question">

                <p class="question-title">

                    6. En las últimas 4 semanas, ¿cuántos días tuvo
                    su hijo/a silbidos en el pecho durante el día
                    a causa del asma?

                </p>

                <div class="act-options act-options-6">

                    ${createOption("act6", "5", "Ninguno")}
                    ${createOption("act6", "4", "1-3 días")}
                    ${createOption("act6", "3", "4-10 días")}
                    ${createOption("act6", "2", "11-18 días")}
                    ${createOption("act6", "1", "19-24 días")}
                    ${createOption("act6", "0", "Cada día")}

                </div>

            </div>


            <!-- PREGUNTA 7 -->

            <div class="act-question">

                <p class="question-title">

                    7. En las últimas 4 semanas, ¿cuántos días se
                    despertó su hijo/a durante la noche, a causa del asma?

                </p>

                <div class="act-options act-options-6">

                    ${createOption("act7", "5", "Ninguno")}
                    ${createOption("act7", "4", "1-3 días")}
                    ${createOption("act7", "3", "4-10 días")}
                    ${createOption("act7", "2", "11-18 días")}
                    ${createOption("act7", "1", "19-24 días")}
                    ${createOption("act7", "0", "Cada día")}

                </div>

            </div>
        `;


        // Activar las respuestas
        const inputs =
            actContainer.querySelectorAll("input[type='radio']");

        inputs.forEach(function (input) {

            input.addEventListener("change", calculateChildACT);

        });
    }


    // ==================================================
    // ACT ADULTO
    // ==================================================

    function loadAdultACT() {

        actContainer.innerHTML = `

            <div class="act-intro">

                <p class="fw-bold">
                    Durante las últimas 4 semanas,
                    responda a las siguientes preguntas.
                </p>

            </div>


            <!-- PROGRESO -->

            <div class="act-progress-container">

                <div class="act-progress-header">

                    <span class="act-progress-label">
                        Progreso
                    </span>

                    <span
                        id="actProgressCounter"
                        class="act-progress-counter">
                        0 de 5
                    </span>

                </div>

                <div class="act-progress">

                    <div
                        id="actProgressBar"
                        class="act-progress-bar">
                    </div>

                </div>

            </div>


            <!-- PREGUNTA 1 -->

            <div class="act-question">

                <p class="question-title">

                    1. En las últimas 4 semanas, ¿cuánto tiempo le ha
                    impedido su asma hacer todo lo que quería en el trabajo,
                    la escuela o en casa?

                </p>

                <div class="act-options act-options-5">

                    ${createOption("adultAct1", "1", "Siempre")}
                    ${createOption("adultAct1", "2", "La mayoría del tiempo")}
                    ${createOption("adultAct1", "3", "Algo del tiempo")}
                    ${createOption("adultAct1", "4", "Un poco del tiempo")}
                    ${createOption("adultAct1", "5", "Nunca")}

                </div>

            </div>


            <!-- PREGUNTA 2 -->

            <div class="act-question">

                <p class="question-title">

                    2. Durante las últimas 4 semanas,
                    ¿con qué frecuencia le ha faltado aire?

                </p>

                <div class="act-options act-options-5">

                    ${createOption("adultAct2", "1", "Más de una vez por día")}
                    ${createOption("adultAct2", "2", "Una vez por día")}
                    ${createOption("adultAct2", "3", "De 3 a 6 veces por semana")}
                    ${createOption("adultAct2", "4", "Una o dos veces por semana")}
                    ${createOption("adultAct2", "5", "Nunca")}

                </div>

            </div>


            <!-- PREGUNTA 3 -->

            <div class="act-question">

                <p class="question-title">

                    3. Durante las últimas 4 semanas, ¿con qué frecuencia
                    sus síntomas de asma (respiración sibilante, tos,
                    falta de aire, opresión en el pecho o dolor) lo
                    despertaron durante la noche o más temprano de lo
                    usual en la mañana?

                </p>

                <div class="act-options act-options-5">

                    ${createOption("adultAct3", "1", "4 o más noches por semana")}
                    ${createOption("adultAct3", "2", "De 2 a 3 noches por semana")}
                    ${createOption("adultAct3", "3", "Una vez por semana")}
                    ${createOption("adultAct3", "4", "Una o dos veces")}
                    ${createOption("adultAct3", "5", "Nunca")}

                </div>

            </div>


            <!-- PREGUNTA 4 -->

            <div class="act-question">

                <p class="question-title">

                    4. Durante las últimas 4 semanas, ¿con qué frecuencia
                    ha usado su inhalador de rescate o medicamento en
                    nebulizador?

                </p>

                <div class="act-options act-options-5">

                    ${createOption("adultAct4", "1", "3 o más veces por día")}
                    ${createOption("adultAct4", "2", "1 ó 2 veces por día")}
                    ${createOption("adultAct4", "3", "2 ó 3 veces por semana")}
                    ${createOption("adultAct4", "4", "Una vez por semana o menos")}
                    ${createOption("adultAct4", "5", "Nunca")}

                </div>

            </div>


            <!-- PREGUNTA 5 -->

            <div class="act-question">

                <p class="question-title">

                    5. ¿Cómo evaluaría el control de su asma
                    durante las últimas 4 semanas?

                </p>

                <div class="act-options act-options-5">

                    ${createOption("adultAct5", "1", "No controlada, en absoluto")}
                    ${createOption("adultAct5", "2", "Mal controlada")}
                    ${createOption("adultAct5", "3", "Algo controlada")}
                    ${createOption("adultAct5", "4", "Bien controlada")}
                    ${createOption("adultAct5", "5", "Completamente controlada")}

                </div>

            </div>
        `;


        // Activar las respuestas
        const inputs =
            actContainer.querySelectorAll("input[type='radio']");

        inputs.forEach(function (input) {

            input.addEventListener("change", calculateAdultACT);

        });
    }


    // ==================================================
    // CREAR TARJETA DE RESPUESTA
    // ==================================================

    function createOption(name, value, text) {

        return `

            <label class="act-option">

                <input
                    type="radio"
                    name="${name}"
                    value="${value}"
                >

                <span class="act-score">
                    ${value}
                </span>

                <span class="act-text">
                    ${text}
                </span>

            </label>
        `;
    }


    // ==================================================
    // CALCULAR ACT INFANTIL
    // ==================================================

    function calculateChildACT() {

        let total = 0;
        let answered = 0;

        for (let i = 1; i <= 7; i++) {

            const selected =
                document.querySelector(
                    `input[name="act${i}"]:checked`
                );

            if (selected) {

                total += Number(selected.value);
                answered++;

            }
        }


        updateACTProgress(answered, 7);

        setACTScore(total);


        if (answered < 7) {

            setACTInterpretation(
                `${answered}/7 preguntas contestadas`,
                "secondary"
            );

            return;
        }


        setACTInterpretation(
            getInterpretation(total),
            getInterpretationClass(total)
        );
    }


    // ==================================================
    // CALCULAR ACT ADULTO
    // ==================================================

    function calculateAdultACT() {

        let total = 0;
        let answered = 0;

        for (let i = 1; i <= 5; i++) {

            const selected =
                document.querySelector(
                    `input[name="adultAct${i}"]:checked`
                );

            if (selected) {

                total += Number(selected.value);
                answered++;

            }
        }


        updateACTProgress(answered, 5);

        setACTScore(total);


        if (answered < 5) {

            setACTInterpretation(
                `${answered}/5 preguntas contestadas`,
                "secondary"
            );

            return;
        }


        setACTInterpretation(
            getInterpretation(total),
            getInterpretationClass(total)
        );
    }


    // ==================================================
    // ACTUALIZAR PROGRESO
    // ==================================================

    function updateACTProgress(answered, totalQuestions) {

        const counter =
            document.getElementById("actProgressCounter");

        const progressBar =
            document.getElementById("actProgressBar");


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
    // INTERPRETACIÓN
    // ==================================================

    function getInterpretation(score) {

        if (score >= 20) {
            return "Asma controlada";
        }

        if (score >= 16) {
            return "Asma parcialmente controlada";
        }

        return "Asma no controlada";
    }


    function getInterpretationClass(score) {

        if (score >= 20) {
            return "success";
        }

        if (score >= 16) {
            return "warning";
        }

        return "danger";
    }


    // ==================================================
    // MOSTRAR PUNTUACIÓN
    // ==================================================

    function setACTScore(score) {

        const scoreElement =
            document.getElementById("actScore");

        if (scoreElement) {
            scoreElement.textContent = score;
        }
    }


    // ==================================================
    // MOSTRAR INTERPRETACIÓN
    // ==================================================

    function setACTInterpretation(text, type) {

        const interpretation =
            document.getElementById("actInterpretation");

        if (!interpretation) {
            return;
        }


        interpretation.innerHTML = `
            <span class="text-${type} fw-bold">
                ${text}
            </span>
        `;
    }


    // ==================================================
    // REINICIAR RESULTADO
    // ==================================================

    function resetACT() {

        const scoreElement =
            document.getElementById("actScore");

        const interpretation =
            document.getElementById("actInterpretation");


        if (scoreElement) {
            scoreElement.textContent = "--";
        }

        if (interpretation) {
            interpretation.textContent = "--";
        }
    }

});