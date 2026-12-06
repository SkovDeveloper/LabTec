import { renderAllIcons } from '/Utils/interfaceLoader.util.js'
import { createScrollPaginator } from '/Utils/pagination.util.js'

const clinicalSpecialtiesData = [
    {
        area: 'Patología',
        title: 'Histopatología: Tejidos y Piezas Quirúrgicas',
        subtitle: 'Formol al 10% · Formato SOL-HPT-02',
        icon: 'Microscope',
        containerType: 'Frasco plástico boca ancha (doble del tamaño del tejido)',
        preservation: 'Temperatura ambiente · Inmersión total en formol al 10%',
        requiredForm: 'SOL-HPT-02 V0 (Solicitud de Estudio Histopatológico)',
        imageAsset: '/Source/sampleGuidelines/assets/Guide_PathologyBiopsy.png',
        steps: [
            'Colocar la pieza quirúrgica o biopsia en un contenedor plástico rígido de boca ancha y tapa de rosca hermética con capacidad mínima del doble (idealmente 10 veces) del volumen del tejido.',
            'Cubrir el tejido en su totalidad con formalina tamponada (formol al 10%) inmediatamente tras la obtención para impedir la autolisis celular.',
            'Rotular el cuerpo del frasco con nombre completo del paciente, edad, fecha de toma y sitio anatómico o pieza quirúrgica enviada.',
            'Introducir el frasco sellado con cinta en bolsa plástica de seguridad y adjuntar la solicitud SOL-HPT-02 con resumen clínico e imágenes diagnósticas.'
        ],
        rejectionCriteria: [
            'Muestras enviadas en agua, solución salina, alcohol, jabón o formol absoluto sin diluir.',
            'Frascos de vidrio (riesgo de ruptura), botellas de cuello angosto que impidan extraer el tejido o jeringas.',
            'Tejidos parcialmente descubiertos de formol o con signos de autolisis.',
            'Falta de identificación en el frasco o ausencia de la solicitud histopatológica.'
        ]
    },
    {
        area: 'Patología',
        title: 'Bloques de Parafina e Inmunohistoquímica',
        subtitle: 'Marcadores HER2, BCL-2, PD-L1 · Revisión de casos',
        icon: 'Grid',
        containerType: 'Caja rígida de cartón o plástico sellada',
        preservation: 'Temperatura ambiente (proteger del calor excesivo)',
        requiredForm: 'SOL-HPT-02 V0 + Reporte histopatológico previo',
        imageAsset: '/Source/sampleGuidelines/assets/Guide_ParaffinBlock.png',
        steps: [
            'Acomodar los bloques de parafina (FFPE) dentro de una caja rígida de plástico o cartón que evite aplastamientos.',
            'Rotular la caja exterior con nombre completo del paciente, edad, fecha de toma y órgano o pieza quirúrgica.',
            'Anexar copia del reporte histopatológico previo cuando se solicite segunda opinión o paneles de inmunohistoquímica (BCL-2, HER2/Neu, CK34BE12, PD-L1).'
        ],
        rejectionCriteria: [
            'Bloques derretidos por exposición térmica o sin identificación legible.',
            'Ausencia de reporte previo o datos clínicos indispensables para la interpretación.'
        ]
    },
    {
        area: 'Citología',
        title: 'Citología Cervicovaginal (Papanicolaou Convencional)',
        subtitle: 'Fijación inmediata · Formato SOL-PAP-03',
        icon: 'Document',
        containerType: 'Laminilla portaobjetos en portalaminillas o sobre sellado',
        preservation: 'Fijación en alcohol al 96% o citospray · Temperatura ambiente',
        requiredForm: 'SOL-PAP-03 V0 (Solicitud de Citología Cervicovaginal)',
        imageAsset: '/Source/sampleGuidelines/assets/Guide_CytologyPap.png',
        steps: [
            'Verificar abstinencia sexual de 3 días, ausencia de menstruación y no haber aplicado óvulos, duchas o tratamientos tópicos.',
            'Rotular las iniciales del paciente en el extremo esmerilado del portaobjetos utilizando exclusivamente lápiz punta de diamante.',
            'Realizar el extendido uniforme y fijar de inmediato con alcohol al 96% o citospray a 20 cm de distancia; dejar secar horizontalmente.',
            'Colocar en portalaminillas rígido o sobre rotulado (nombre, edad, fecha de toma) con el cuestionario SOL-PAP-03 engrapado.'
        ],
        rejectionCriteria: [
            'Laminillas fragmentadas irreparables o enviadas sin rotular con lápiz diamante.',
            'Extendidos realizados sobre cubreobjetos en lugar de portaobjetos.',
            'Muestras sin fijar, con secado al aire, contaminadas con sangre/orina en más del 75% del epitelio o resguardadas por más de 6 días.'
        ]
    },
    {
        area: 'Citología',
        title: 'Citología en Base Líquida, BAAF y Líquidos Orgánicos',
        subtitle: 'Vial sellado con Parafilm · Uretral y Secreciones',
        icon: 'DrinkToGo',
        containerType: 'Vial oficial con medio preservante o tubo hermético',
        preservation: 'Temperatura ambiente (Base líquida) / Refrigeración 2 a 8 °C (Líquidos)',
        requiredForm: 'SOL-PAP-03 V0 / SOL-CIT-URE V0',
        imageAsset: '/Source/sampleGuidelines/assets/Guide_LiquidCytology.png',
        steps: [
            'En Base Líquida: introducir el cabezal del cytobrush dentro del vial con líquido conservador, cerrar a tope y sellar la unión con Parafilm.',
            'En BAAF (glándula mamaria, tiroides, secreción de pezón): fijar las laminillas inmediatamente en alcohol al 96% e indicar el sitio anatómico exacto.',
            'En Líquidos Orgánicos (pleural, ascítico, pericárdico, sinovial): enviar en tubo o frasco hermético dentro de bolsa plástica sellada (si se envía en jeringa, retirar la aguja y sellar con Parafilm).'
        ],
        rejectionCriteria: [
            'Base líquida trasvasada a frascos caseros o contenedores distintos al vial original.',
            'Jeringas enviadas con aguja expuesta (riesgo biológico grave) o recipientes con derrame.'
        ]
    },
    {
        area: 'Citogenética',
        title: 'Citogenética: Cariotipo, FISH y Microarreglos',
        subtitle: 'Heparina Sódica / EDTA · Formatos SOL-CAR-04 y SOL-CEC-12',
        icon: 'Pulse',
        containerType: 'Tubo Tapón Verde (Heparina de Sodio) o Lila (EDTA)',
        preservation: 'Refrigeración 2 a 8 °C · Envío inmediato (Lunes a Miércoles)',
        requiredForm: 'SOL-CAR-04 V0 + Cuestionario SOL-CEC-12 + Consentimiento SOL-CIB-13',
        imageAsset: '/Source/sampleGuidelines/assets/Guide_Cytogenetics.png',
        steps: [
            'Para Cariotipo y FISH (sangre periférica o médula ósea): recolectar 5 mL en Tubo Tapón Verde con Heparina de Sodio en condiciones de estricta esterilidad.',
            'Para biología molecular, microarreglos (Cytoscan/Oncoscan), BRCA-1/2 o mutaciones por PCR (JAK2, FLT3, BCR/ABL): recolectar 4 a 5 mL en Tubo Tapón Lila (EDTA).',
            'Programar la toma entre lunes y miércoles (no enviar en vísperas de días festivos) y adjuntar obligatoriamente el Consentimiento Informado Genético firmado por paciente y médico.'
        ],
        rejectionCriteria: [
            'Muestras tomadas con Heparina de Litio cuando el protocolo exige Heparina de Sodio.',
            'Presencia de coágulos, hemólisis severa o congelación accidental de sangre total.',
            'Falta del Consentimiento Informado (SOL-CIB-13) o del Cuestionario de Citogenética (SOL-CEC-12).'
        ]
    },
    {
        area: 'Bacteriología',
        title: 'Microbiología, Cultivos y Medios de Transporte',
        subtitle: 'Stuart, Cary-Blair, UTM y Hemocultivos BACTEC',
        icon: 'Beaker',
        containerType: 'Hisopo Stuart/Amies, Frasco estéril boca ancha o Frasco Hemocultivo',
        preservation: 'Temperatura ambiente (Stuart/Hemocultivos) · 2 a 8 °C (Orina/Coprocultivo)',
        requiredForm: 'Requisición clínica indicando sitio anatómico y antibióticos previos',
        imageAsset: '/Source/sampleGuidelines/assets/Guide_Microbiology.png',
        steps: [
            'Verificar que el paciente haya suspendido cualquier tratamiento antibiótico de 3 a 7 días antes de la toma.',
            'En exudados (faríngeo, ótico, ocular, herida, vaginal): emplear hisopo con medio Stuart y anexar laminilla fijada cuando el estudio lo requiera.',
            'En exudado uretral y PCR para Chlamydia/Mycoplasma: usar hisopo uretral de dacrón o alginato (nunca algodón con tallo de madera) e introducir 4 cm en la uretra con 2 horas de retención urinaria.',
            'En Urocultivo y Coprocultivo: recolectar en frasco estéril de boca ancha y tapa rosca hermética (mínimo 20 mL de primera orina de la mañana o muestra fecal del tamaño de una nuez).'
        ],
        rejectionCriteria: [
            'Muestras de esputo compuestas únicamente por saliva.',
            'Heces u orina enviadas en pañales, frascos de vidrio, vasos domésticos o bolsas plásticas.',
            'Hisopos secos para determinaciones por PCR que exigen medio líquido especializado.'
        ]
    },
    {
        area: 'Inmunología',
        title: 'Inmunofenotipo, Citometría de Flujo y Tipificación HLA',
        subtitle: 'Leucemias, HPN, Enfermedad Mínima Residual y Trasplantes',
        icon: 'Drop',
        containerType: 'Tubo Tapón Lila (EDTA K2) / Tubo ACD',
        preservation: 'Temperatura ambiente o Refrigeración según marcador · Estabilidad < 48 h',
        requiredForm: 'SOL-EMR08 / SOL-INMF-05 / SOL-INHPN-09 / SOL-HLA-06',
        imageAsset: '/Source/sampleGuidelines/assets/Guide_FlowCytometry.png',
        steps: [
            'Para Inmunofenotipo de Leucemias, HPN y subpoblaciones linfocitarias (CD3, CD4, CD8, CD19, CD20, CD56): recolectar 4 a 5 mL de sangre periférica o médula ósea en EDTA y enviar el mismo día.',
            'Para Enfermedad Mínima Residual (SOL-EMR08): es obligatorio anexar copia de los histogramas del inmunofenotipo inicial al diagnóstico.',
            'Para Tipificación Molecular HLA y PRA de Trasplante: anexar la Historia Clínica del Receptor y Donador (SOL-HC-11 / SOL-HLA-06) especificando historial de transfusiones.'
        ],
        rejectionCriteria: [
            'Muestras con más de 48 horas desde la extracción o expuestas a contacto directo con geles congelados.',
            'Enfermedad mínima residual sin reporte de inmunofenotipo previo.'
        ]
    }
]

const venipunctureStepsData = [
    { step: '01', phase: 'Comunicación', title: 'Identificación activa', description: 'Confirmar nombre completo, edad y estudios solicitados comparando contra la requisición.' },
    { step: '02', phase: 'Pre-analítica', title: 'Verificación de ayuno', description: 'Corroborar ayuno de 8 a 12 horas y restricciones de medicamentos o ejercicio previo.' },
    { step: '03', phase: 'Preparación', title: 'Reunión de insumos', description: 'Seleccionar tubos BD Vacutainer, aguja estéril, soporte, torniquete, torundas y gradilla.' },
    { step: '04', phase: 'Trazabilidad', title: 'Rotulado de tubos', description: 'Etiquetar e identificar cada tubo con nombre completo, edad, fecha y hora en presencia del paciente.' },
    { step: '05', phase: 'Ergonomía', title: 'Posición del paciente', description: 'Colocar al paciente cómodamente sentado con el brazo extendido en línea recta sobre el reposabrazos.' },
    { step: '06', phase: 'Anatomía', title: 'Selección de la vena', description: 'Inspeccionar la fosa antecubital priorizando la vena cubital media, seguida de la cefálica y la basílica.' },
    { step: '07', phase: 'Bioseguridad', title: 'Bata y guantes', description: 'Portar bata clínica cerrada y colocarse guantes nuevos antes de iniciar la antisepsia.' },
    { step: '08', phase: 'Antisepsia', title: 'Asepsia con alcohol', description: 'Frotar la zona de punción con torunda impregnada en alcohol al 70-95% y dejar evaporar por completo.' },
    { step: '09', phase: 'Compresión', title: 'Colocación de torniquete', description: 'Colocar el torniquete de 7.5 a 10 cm por encima del sitio de punción por no más de 1 minuto.' },
    { step: '10', phase: 'Punción', title: 'Venopunción con bisel arriba', description: 'Retirar el capuchón, puncionar con el bisel hacia arriba en ángulo de 15° a 30° y acoplar el primer tubo.' },
    { step: '11', phase: 'Flujo', title: 'Liberación y secuencia', description: 'Liberar el torniquete en cuanto fluya sangre y extraer los tubos respetando el orden oficial.' },
    { step: '12', phase: 'Homogeneización', title: 'Inversión suave inmediata', description: 'Invertir suavemente en 180° cada tubo el número de veces indicado (sin agitar bruscamente para evitar hemólisis).' },
    { step: '13', phase: 'Retiro', title: 'Extracción de la aguja', description: 'Colocar torunda limpia sobre el sitio y retirar la aguja suavemente en el mismo ángulo de inserción.' },
    { step: '14', phase: 'RPBI', title: 'Descarte en contenedor rígido', description: 'Desechar de inmediato la aguja en el contenedor rojo rígido de punzocortantes RPBI sin reencapuchar.' },
    { step: '15', phase: 'Hemostasia', title: 'Presión sin flexionar', description: 'Indicar al paciente que mantenga presión firme sobre la torunda manteniendo el brazo extendido sin doblarlo.' },
    { step: '16', phase: 'Higiene', title: 'Retiro de guantes', description: 'Retirarse los guantes de forma segura y realizar higiene de manos clínica.' },
    { step: '17', phase: 'Recuperación', title: 'Reposo de 5 minutos', description: 'Aconsejar al paciente permanecer sentado descansando durante 5 minutos y verificar ausencia de sangrado.' }
]

const tubeOrderData = [
    { order: 1, capName: 'Frasco Hemocultivo', colorHex: '#ff8c00', additive: 'Caldo nutritivo BD BACTEC', area: 'Microbiología (Aerobio / Anaerobio)', inversions: '5 inversiones suaves', volume: '10 mL adulto / 5 mL pediátrico' },
    { order: 2, capName: 'Tapón Azul Cielo', colorHex: '#0078d4', additive: 'Citrato de Sodio al 3.2%', area: 'Coagulación (TP, TTPa, Fibrinógeno, Dímero D)', inversions: '3 a 4 inversiones', volume: '2.7 mL (Aforar exacto 1:9)' },
    { order: 3, capName: 'Tapón Dorado / Amarillo', colorHex: '#ffb900', additive: 'Activador de coagulación + Gel separador', area: 'Química clínica, Inmunología, Hormonas y Serología', inversions: '5 inversiones', volume: '3.5 a 5 mL (Centrifugar)' },
    { order: 4, capName: 'Tapón Rojo', colorHex: '#d13438', additive: 'Sin anticoagulante (Con silicón)', area: 'Química clínica, Banco de sangre, Drogas terapéuticas', inversions: '8 a 10 inversiones', volume: '6 mL (Trasvasar suero)' },
    { order: 5, capName: 'Tapón Naranja', colorHex: '#da3b01', additive: 'Gel separador + Trombina', area: 'Obtención de suero rápido de urgencia', inversions: '5 a 6 inversiones', volume: '5 mL' },
    { order: 6, capName: 'Tapón Verde', colorHex: '#107c10', additive: 'Heparina de Sodio o Litio', area: 'Citogenética (Cariotipo/FISH), Química en plasma, Fragilidad', inversions: '8 a 10 inversiones', volume: '4 a 5 mL' },
    { order: 7, capName: 'Tapón Lila', colorHex: '#881798', additive: 'Anticoagulante EDTA K2', area: 'Hematología (BH), HbA1c, Biología Molecular (PCR), Banco de sangre', inversions: '8 a 10 inversiones', volume: '4 a 5 mL' },
    { order: 8, capName: 'Tapón Blanco (PPT)', colorHex: '#bbbbbb', additive: 'Gel separador + EDTA K2', area: 'Determinaciones moleculares y Carga Viral en plasma', inversions: '8 a 10 inversiones', volume: '5 mL' },
    { order: 9, capName: 'Tapón Gris', colorHex: '#767676', additive: 'Oxalato de Potasio / Fluoruro de Sodio', area: 'Pruebas de Lactato, Glucosa y Cianuro', inversions: '8 inversiones', volume: '3 a 4 mL' },
    { order: 10, capName: 'Tapón Azul Rey', colorHex: '#0063b1', additive: 'EDTA libre de metales traza', area: 'Toxicología industrial (Aluminio, Arsénico, Cadmio, Cromo)', inversions: '8 a 10 inversiones', volume: '5 mL (Fuera del área laboral)' }
]

const neonatalStepsData = [
    { step: 'Paso 1 y 2', title: 'Delimitación del talón y asepsia', detail: 'Trazar dos líneas imaginarias hacia los bordes laterales del talón para proteger el calcáneo. Limpiar con alcohol al 70% y dejar evaporar por completo (nunca usar antisépticos yodados).' },
    { step: 'Paso 3 y 4', title: 'Punción única y contacto sin tocar piel', detail: 'Introducir la lanceta estéril con un movimiento firme casi perpendicular. Descartar la primera gota si contiene alcohol y poner el papel filtro en contacto con la gota sin tocar la piel del recién nacido.' },
    { step: 'Paso 5 y 6', title: 'Saturación uniforme de los 5 círculos', detail: 'Dejar que una sola gota grande impregne por completo cada círculo hasta traspasar la cara posterior de la tarjeta. Nunca encimar varias gotas pequeñas en un mismo círculo.' },
    { step: 'Paso 7 y 8', title: 'Hemostasia y secado horizontal por 3 horas', detail: 'Elevar el pie por encima del nivel del corazón presionando con algodón seco. Secar la tarjeta en posición horizontal a temperatura ambiente durante 3 horas lejos de fuentes de calor.' },
    { step: 'Paso 9 y 10', title: 'Resguardo con desecante y envío', detail: 'Sin tocar las manchas hemáticas, verificar la ficha (Nombre del RN y madre, sexo, fecha/hora de nacimiento, peso y médico) y guardar en sobre con desecante en refrigeración (2 a 8 °C).' }
]

const neonatalRejectionsData = [
    { cause: 'Muestra sobresaturada o con coágulos', reason: 'Se aplicaron múltiples gotas encimadas sobre el mismo círculo o se emplearon tubos capilares que rasparon la fibra del papel filtro.' },
    { cause: 'Muestra insuficiente (Gota pequeña)', reason: 'Las gotas no llenaron la circunferencia punteada o la sangre no traspasó hacia el reverso de la tarjeta Guthrie.' },
    { cause: 'Muestra diluida / Anillos de suero', reason: 'Se exprimió el área vecina del talón mezclando líquido intersticial con la sangre, o no se dejó evaporar el alcohol antes de puncionar.' },
    { cause: 'Extensión al círculo vecino o humedad', reason: 'La gota corrió sobre la piel antes de absorberse o la tarjeta fue guardada en bolsa plástica antes de cumplir las 3 horas de secado.' }
]

const videoTutorialsData = [
    {
        title: 'Técnica estandarizada de venopunción al vacío (CLSI / EFLM)',
        category: 'Flebotomía clínica · 06:40 min',
        description: 'Selección anatómica en fosa antecubital, tiempo máximo de torniquete y prevención de hemólisis mecánica.',
        thumbAsset: '/Source/sampleGuidelines/assets/Video_Thumb_Venipuncture.png',
        videoUrl: 'https://www.youtube.com/results?search_query=BD+Vacutainer+venipuncture+technique+procedure'
    },
    {
        title: 'Punción capilar de talón y llenado de papel filtro Guthrie',
        category: 'Tamiz Neonatal · 05:15 min',
        description: 'Demostración de las líneas imaginarias de Blumenfeld, llenado de tarjeta por una sola cara y secado horizontal.',
        thumbAsset: '/Source/sampleGuidelines/assets/Video_Thumb_NeonatalHeel.png',
        videoUrl: 'https://www.youtube.com/results?search_query=toma+de+muestra+tamiz+metabolico+neonatal+talon'
    },
    {
        title: 'Toma de Citología Cervicovaginal y Base Líquida',
        category: 'Citología y Patología · 07:20 min',
        description: 'Uso correcto de espátula de Ayre y cytobrush endocervical, fijación inmediata con citospray y sellado de vial con Parafilm.',
        thumbAsset: '/Source/sampleGuidelines/assets/Video_Thumb_CytologyPap.png',
        videoUrl: 'https://www.youtube.com/results?search_query=toma+de+muestra+citologia+cervicovaginal+base+liquida'
    }
]

const ensureSpecialtyDialog = () =>
{
    let dialog = document.getElementById('SpecialtyDetailDialog')
    if (dialog) return dialog

    dialog = document.createElement('dialog')
    dialog.id = 'SpecialtyDetailDialog'
    dialog.className = 'GuidelineDetailDialog'
    document.body.append(dialog)

    dialog.addEventListener('click', event =>
    {
        if (event.target === dialog || event.target.closest('#DismissSpecialtyDialog'))
        {
            dialog.close()
        }
    })

    return dialog
}

const showSpecialtyDetailDialog = item =>
{
    const dialog = ensureSpecialtyDialog()

    const stepsMarkup = item.steps.map((stepText, index) => `
        <div class="Layout_OrientationHorizontal Layout_Spacing120 Layout_VerticalAlignment">
            <span class="Badge PrimaryCaptionText SemiboldTextWeight">${ index + 1 }</span>
            <p class="PrimaryBodyText SecondaryTextFillColor">${ stepText }</p>
        </div>
    `).join('')

    const rejectionsMarkup = item.rejectionCriteria.map(reason => `
        <p class="PrimaryCaptionText">• ${ reason }</p>
    `).join('')

    dialog.innerHTML = `
        <div class="ContainerWithStandardPadding CardItem CardItemHeader Layout_Spacing200 Layout_OrientationVertical">
            <div class="Badge BadgeOnElement PrimaryCaptionText SecondaryTextFillColor">${ item.area }</div>

            <div class="Layout_Spacing040 Layout_OrientationVertical">
                <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
                    <h5>${ item.title }</h5>

                    <button class="SubtleButton" id="DismissSpecialtyDialog" type="button">
                        <div data-icon="Dismiss" data-icon-size="Default"></div>
                    </button>
                </div>
                <p class="PrimaryTextFillColorAccent">${ item.subtitle }</p>
            </div>

            <div class="Layout_OrientationVertical Layout_Spacing080">
                <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween">
                    <p class="PrimaryCaptionText SecondaryTextFillColor">Contenedor requerido</p>
                    <p class="PrimaryCaptionText SemiboldTextWeight">${ item.containerType }</p>
                </div>
                <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween">
                    <p class="PrimaryCaptionText SecondaryTextFillColor">Conservación y transporte</p>
                    <p class="PrimaryCaptionText SemiboldTextWeight">${ item.preservation }</p>
                </div>
                <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween">
                    <p class="PrimaryCaptionText SecondaryTextFillColor">Formato asociado</p>
                    <p class="PrimaryCaptionText SemiboldTextWeight">${ item.requiredForm }</p>
                </div>
            </div>
        </div>

        <div class="ContainerWithStandardPadding Layout_OrientationVertical Layout_Spacing240">
            <div class="Layout_OrientationVertical Layout_Spacing120">
                <p class="PrimaryBodyText SemiboldTextWeight">Protocolo de preparación y envío</p>
                ${ stepsMarkup }
            </div>

            <div class="InfoBar InfoBarError Layout_OrientationVertical Layout_Spacing080">
                <p class="PrimaryCaptionText SemiboldTextWeight">Criterios estrictos de rechazo en recepción</p>
                ${ rejectionsMarkup }
            </div>
        </div>
    `

    renderAllIcons()
    dialog.showModal()
}

const renderSpecialtiesGrid = (selectedArea = 'All') =>
{
    const container = document.getElementById('SpecialtiesGridContainer')
    if (!container) return

    const filteredItems = selectedArea === 'All'
        ? clinicalSpecialtiesData
        : clinicalSpecialtiesData.filter(item => item.area === selectedArea)

    container.innerHTML = filteredItems.map((item, index) => `
        <div class="InteractuableCard CardItem Layout_OrientationVertical Layout_JustifySpaceBetween Layout_Spacing240"
             data-specialty-index="${ index }">
            
            <div class="Badge BadgeOnElement_Right PrimaryCaptionText SecondaryTextFillColor">${ item.area }</div>
            
            <div class="Layout_OrientationVertical Layout_Spacing160">
                <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalItemsAlignment_Center">
                    <div data-icon="${ item.icon }" data-icon-size="Big"></div>
                </div>

                <div class="Layout_OrientationVertical Layout_Spacing080">
                    <p class="SemiboldTextWeight PrimaryBodyLarge">${ item.title }</p>
                    <p class="PrimaryCaptionText PrimaryTextFillColorAccent">${ item.subtitle }</p>
                </div>

                <p class="PrimaryCaptionText SecondaryTextFillColor">${ item.steps[0] }</p>
            </div>

            <div class="Layout_OrientationVertical Layout_Spacing120">
                <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween">
                    <p class="PrimaryCaptionText SecondaryTextFillColor">Conservación</p>
                    <p class="PrimaryCaptionText SemiboldTextWeight EllipsisIn1Line">${ item.preservation }</p>
                </div>

                <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalItemsAlignment_Center">
                    <p class="PrimaryCaptionText SemiboldTextWeight">Ver protocolo y rechazos</p>
                    <div data-icon="Open" data-icon-size="Default"></div>
                </div>
            </div>
        </div>
    `).join('')

    container.querySelectorAll('[data-specialty-index]').forEach(cardElement =>
    {
        cardElement.addEventListener('click', () =>
        {
            const targetItem = filteredItems[Number(cardElement.dataset.specialtyIndex)]
            if (targetItem) showSpecialtyDetailDialog(targetItem)
        })
    })

    renderAllIcons()
}

const renderVenipunctureSteps = () =>
{
    const container = document.getElementById('VenipunctureStepsContainer')
    if (!container) return

    container.innerHTML = venipunctureStepsData.map(item => `
        <div class="CardItem Layout_OrientationVertical Layout_JustifySpaceBetween Layout_Spacing200" style="min-width: 290px;">
            <div class="Layout_OrientationVertical Layout_Spacing120">
                <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalItemsAlignment_Center">
                    <span class="PrimaryCaptionText PrimaryTextFillColorAccent SemiboldTextWeight">${ item.phase }</span>
                    <h5 class="SecondaryTextFillColor">Paso ${ item.step }</h5>
                </div>
                <p class="SemiboldTextWeight PrimaryBodyLarge">${ item.title }</p>
                <p class="PrimaryCaptionText SecondaryTextFillColor">${ item.description }</p>
            </div>
        </div>
    `).join('')

    createScrollPaginator({
        container: '#VenipunctureStepsContainer',
        previousButton: '#VenipuncturePreviousPage',
        nextButton: '#VenipunctureNextPage',
        itemsPerStep: 3
    })
}

const renderTubeOrderGrid = () =>
{
    const container = document.getElementById('TubeOrderGridContainer')
    if (!container) return

    container.innerHTML = tubeOrderData.map(tube => `
        <div class="CardItem Layout_OrientationVertical Layout_JustifySpaceBetween Layout_Spacing160">
            
            <div class="Badge BadgeOnElement_Right TubeCapIndicator" style="background-color: ${ tube.colorHex };"></div>
            
            <div class="Layout_OrientationHorizontal Layout_Spacing160 Layout_VerticalItemsAlignment_Center">
                <div class="Layout_OrientationVertical Layout_Spacing040">
                    <p class="SemiboldTextWeight PrimaryBodyLarge">${ tube.capName }</p>
                    <p class="PrimaryCaptionText SemiboldTextWeight">Orden #${ tube.order } · ${ tube.inversions }</p>
                </div>
            </div>

            <div class="Layout_OrientationVertical Layout_Spacing080">
                <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween">
                    <p class="PrimaryCaptionText SecondaryTextFillColor">Aditivo</p>
                    <p class="PrimaryCaptionText SemiboldTextWeight">${ tube.additive }</p>
                </div>
                <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween">
                    <p class="PrimaryCaptionText SecondaryTextFillColor">Volumen</p>
                    <p class="PrimaryCaptionText SemiboldTextWeight">${ tube.volume }</p>
                </div>
                <p class="PrimaryCaptionText SecondaryTextFillColor">${ tube.area }</p>
            </div>
        </div>
    `).join('')
}

const renderNeonatalSection = () =>
{
    const stepsContainer = document.getElementById('NeonatalStepsContainer')
    const rejectionsContainer = document.getElementById('NeonatalRejectionsContainer')

    if (stepsContainer)
    {
        stepsContainer.innerHTML = neonatalStepsData.map(item => `
            <div class="CardItem Layout_OrientationVertical Layout_Spacing120">
                <p class="PrimaryCaptionText PrimaryTextFillColorAccent SemiboldTextWeight">${ item.step }</p>
                <p class="SemiboldTextWeight PrimaryBodyLarge">${ item.title }</p>
                <p class="PrimaryCaptionText SecondaryTextFillColor">${ item.detail }</p>
            </div>
        `).join('')
    }

    if (rejectionsContainer)
    {
        rejectionsContainer.innerHTML = neonatalRejectionsData.map(item => `
            <div class="InfoBar InfoBarError Layout_OrientationVertical Layout_Spacing080">
                <p class="PrimaryBodyText SemiboldTextWeight">${ item.cause }</p>
                <p class="PrimaryCaptionText">${ item.reason }</p>
            </div>
        `).join('')
    }
}

const renderVideoTutorials = () =>
{
    const container = document.getElementById('VideoTutorialsContainer')
    if (!container) return

    container.innerHTML = videoTutorialsData.map(video => `
        <a href="${ video.videoUrl }"
           target="_blank"
           rel="noopener noreferrer"
           class="InteractuableCard CardItem Layout_OrientationVertical Layout_Spacing160">
            <div class="VideoThumbnailWrapper">
                <img src="${ video.thumbAsset }" alt="${ video.title }" onerror="this.style.display='none'"/>
                <div class="PlayBadgeOverlay">
                    <div data-icon="Play" data-icon-size="Big"></div>
                </div>
            </div>

            <div class="Layout_OrientationVertical Layout_Spacing080">
                <p class="PrimaryCaptionText PrimaryTextFillColorAccent SemiboldTextWeight">${ video.category }</p>
                <p class="SemiboldTextWeight PrimaryBodyLarge">${ video.title }</p>
                <p class="PrimaryCaptionText SecondaryTextFillColor">${ video.description }</p>
            </div>

            <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalItemsAlignment_Center">
                <p class="PrimaryCaptionText SemiboldTextWeight">Ver procedimiento en video</p>
                <div data-icon="Open" data-icon-size="Default"></div>
            </div>
        </a>
    `).join('')
}

const bindFilterEvents = () =>
{
    const filterBar = document.getElementById('SpecialtyFilterBar')
    if (!filterBar) return

    filterBar.addEventListener('click', event =>
    {
        const chipButton = event.target.closest('[data-area]')
        if (!chipButton) return

        filterBar.querySelectorAll('[data-area]').forEach(btn =>
            btn.classList.toggle('IsSelected', btn === chipButton)
        )

        renderSpecialtiesGrid(chipButton.dataset.area)
    })
}

renderSpecialtiesGrid()
renderVenipunctureSteps()
renderTubeOrderGrid()
renderNeonatalSection()
renderVideoTutorials()
bindFilterEvents()
renderAllIcons()