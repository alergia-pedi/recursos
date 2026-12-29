INTEGRACIÓN FASE 1 — CONSULTA DE ENFERMERÍA DE ASMA

Estructura del paquete:
- index.html: portal principal con el enlace a la consulta y transmisión del idioma.
- recursos.json: añade la tarjeta Consulta de enfermería de asma.
- enfermeria/consulta-asma/: aplicación existente con la pantalla de selección de idioma retirada,
  idioma recibido por URL y estilos adaptados a la paleta del portal.

Para publicar:
1. Haz una copia de seguridad de los archivos actuales del repositorio.
2. Sustituye el index.html de la raíz por el incluido en este paquete.
3. Sustituye recursos.json por el incluido.
4. Copia la carpeta enfermeria/consulta-asma/ en la carpeta enfermeria/ del repositorio.
5. Mantén intacta la carpeta enfermeria/provocacion-oral/.

Prueba prevista:
- Entrar al portal, elegir Català y abrir la tarjeta de asma: debe abrir en catalán.
- Repetir el proceso eligiendo Castellano.
- Usar “Volver a recursos de enfermería” para regresar al portal.

Alcance y limitaciones:
- Se conserva la lógica existente de ACT, TAI y catálogo de tratamiento.
- Se corrige una regla CSS provisional que coloreaba en rojo las opciones ACT.
- Los módulos reservados (informe, curso clínico, exacerbaciones, espirometría, etc.) siguen pendientes.
- No se ha implementado almacenamiento de pacientes ni generación de PDF en esta fase.
- El idioma de los textos generados dinámicamente por ACT, TAI y tratamiento aún requiere adaptación.
