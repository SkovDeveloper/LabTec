import { renderAllIcons } from '/Utils/interfaceLoader.util.js'

const PackagingProtocols = [
    {
        Title: '1. Tubos primarios y de trasvase',
        Subtitle: 'Sellado de tapón y gradilla emplayada',
        Description: 'Colocar cinta canela, Masking-tape o Egapack Vitafilm asegurando los tapones de todos los tubos. Acomodarlos verticalmente en gradilla y emplayar, o envolver con material absorbente dentro de bolsa plástica cerrada con liga.'
    },
    {
        Title: '2. Frascos de líquidos y biopsias',
        Subtitle: 'Doble contención antifugas',
        Description: 'Asegurar la tapa de rosca hermética con cinta canela o Parafilm. Introducir cada frasco individualmente en una bolsa plástica transparente y anudar con liga (aplica para orinas, heces, líquidos corporales y biopsias en formol).'
    },
    {
        Title: '3. Laminillas y medios de transporte',
        Subtitle: 'Protección mecánica contra impactos',
        Description: 'Colocar las laminillas rotuladas dentro de portalaminillas rígido envuelto en papel burbuja y bolsa con ligadura. Los medios Stuart o Cary-Blair se agrupan en bolsa plástica sellada.'
    },
    {
        Title: '4. Hielera, requisición y sello exterior',
        Subtitle: 'Embalaje exterior UN3373',
        Description: 'Acomodar las muestras en la hielera con geles refrigerantes (2 a 8 °C). Colocar las hojas de requisición en bolsa plástica aparte para evitar que se humedezcan, introducir el maletín en caja rígida de unicel o cartón y sellar con cinta canela.'
    }
]

const TemperaturePreservationRows = [
    { Specimen: 'Plasma o Suero (Gel separador / Trasvase)', Temp: '2 a 8 °C (Refrigeración)' },
    { Specimen: 'Sangre total (EDTA K2, Heparina, Citrato)', Temp: '2 a 8 °C (Refrigeración)' },
    { Specimen: 'Fluidos biológicos diversos (LCR, Pleural, Sinovial)', Temp: '2 a 8 °C (Refrigeración)' },
    { Specimen: 'Orina ocasional o de 24 horas', Temp: '2 a 8 °C (Refrigeración)' },
    { Specimen: 'Muestras de Heces (Coprológico / Coprocultivo)', Temp: 'Refrigeración / Ambiente según estudio' },
    { Specimen: 'Medios de transporte Stuart / Copan', Temp: 'Temperatura ambiente' },
    { Specimen: 'Biopsias en formol al 10% y Bloques de parafina', Temp: 'Temperatura ambiente' },
    { Specimen: 'Laminillas fijadas y Papel filtro (Tamiz seco)', Temp: 'Temperatura ambiente' }
]

const FreeMaterialsData = [
    { Item: 'Block de requisiciones y etiquetas de código de barras', Note: 'Incluido en convenio' },
    { Item: 'Tubos de trasvase y sobres de citología', Note: 'Sin costo' },
    { Item: 'Hisopos uretrales y vaginales', Note: 'Sin costo' },
    { Item: 'Medios para Ureaplasma/Mycoplasma y PCR (VPH, Chlamydia, COVID)', Note: 'Sin costo' },
    { Item: 'Viales de Citología Cervical en Base Líquida', Note: 'Sin costo' },
    { Item: 'Papel filtro para Tamiz Neonatal', Note: 'Devolver en 3 a 5 días (de lo contrario genera cargo)' },
    { Item: 'Frascos de Hemocultivo Aerobio y Anaerobio', Note: 'Devolver en 3 a 5 días (de lo contrario genera cargo)' }
]

const SaleMaterialsData = [
    { Item: 'Medios de transporte Stuart', Note: 'Venta por pieza o caja' },
    { Item: 'Tubos BD Vacutainer Tapón Rojo y Amarillo (Gel separador)', Note: 'Venta a clientes' },
    { Item: 'Tubos BD Vacutainer Tapón Lila (EDTA) y Azul (Citrato)', Note: 'Venta a clientes' },
    { Item: 'Agujas BD Vacutainer para toma múltiple', Note: 'Venta a clientes' }
]

const OfficialFormsList = [
    { Code: 'SOL-CAR-04 V0', Name: 'Solicitud de Estudio para Cariotipo', Area: 'Citogenética (Sangre, Médula, Líquido amniótico)' },
    { Code: 'SOL-CEC-12', Name: 'Cuestionario para Estudios de Citogenética y FISH', Area: 'Cariotipo, FISH y Microarreglos Cytoscan/Oncoscan' },
    { Code: 'SOL-CIB-13', Name: 'Consentimiento Informado para Análisis Genéticos', Area: 'Obligatorio firmado por paciente y médico' },
    { Code: 'SOL-EMG-01 V0', Name: 'Solicitud de Estudio Marcador Gestacional', Area: 'Doble y Cuádruple Marcador (Anexar último USG)' },
    { Code: 'SOL-EMR08 V0', Name: 'Solicitud de Enfermedad Mínima Residual', Area: 'Anexar histogramas de inmunofenotipo previo' },
    { Code: 'SOL-HC-11 / HLA-06', Name: 'Historia Clínica Receptor/Donador y Tipificación HLA', Area: 'Protocolos de trasplante renal y médula ósea' },
    { Code: 'SOL-HPT-02 V0', Name: 'Solicitud de Estudio Histopatológico', Area: 'Biopsias y piezas quirúrgicas en formol al 10%' },
    { Code: 'SOL-PAP-03 / URE', Name: 'Solicitud de Citología Cervicovaginal y Uretral/VPH', Area: 'Papanicolaou, Base Líquida y captura de VPH' },
    { Code: 'SOL-PCM-10 / PP-07', Name: 'Panel Cáncer de Mama BRCA-1/2 y Formato de Paternidad', Area: 'Genética oncológica e identificación de parentesco' }
]

const RenderLogisticsSections = () =>
{
    const PackagingContainer = document.getElementById('PackagingStepsContainer')
    if (PackagingContainer)
    {
        PackagingContainer.innerHTML = PackagingProtocols.map(Item => `
            <Div Class="CardItem Layout_OrientationVertical Layout_Spacing120">
                <P Class="PrimaryCaptionText PrimaryTextFillColorAccent SemiboldTextWeight">${ Item.Subtitle }</P>
                <P Class="SemiboldTextWeight PrimaryBodyLarge">${ Item.Title }</P>
                <P Class="PrimaryCaptionText SecondaryTextFillColor">${ Item.Description }</P>
            </Div>
        `).join('')
    }

    const TempContainer = document.getElementById('TemperatureTableContainer')
    if (TempContainer)
    {
        TempContainer.innerHTML = TemperaturePreservationRows.map(Row => `
            <Div Class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
                <P Class="PrimaryCaptionText SecondaryTextFillColor">${ Row.Specimen }</P>
                <P Class="PrimaryCaptionText SemiboldTextWeight">${ Row.Temp }</P>
            </Div>
        `).join('')
    }

    const FreeContainer = document.getElementById('FreeMaterialsList')
    if (FreeContainer)
    {
        FreeContainer.innerHTML = FreeMaterialsData.map(Row => `
            <Div Class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
                <P Class="PrimaryCaptionText">${ Row.Item }</P>
                <P Class="PrimaryCaptionText SemiboldTextWeight PrimaryTextFillColorAccent">${ Row.Note }</P>
            </Div>
        `).join('')
    }

    const SaleContainer = document.getElementById('SaleMaterialsList')
    if (SaleContainer)
    {
        SaleContainer.innerHTML = SaleMaterialsData.map(Row => `
            <Div Class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
                <P Class="PrimaryCaptionText">${ Row.Item }</P>
                <P Class="PrimaryCaptionText SecondaryTextFillColor">${ Row.Note }</P>
            </Div>
        `).join('')
    }

    const FormsContainer = document.getElementById('ClinicalFormsGrid')
    if (FormsContainer)
    {
        FormsContainer.innerHTML = OfficialFormsList.map(Form => `
            <A Href="/assets/LabtecCatalog.pdf" Download Class="InteractuableCard CardItem Layout_OrientationVertical Layout_JustifySpaceBetween Layout_Spacing160">
                <Div Class="Layout_OrientationVertical Layout_Spacing080">
                    <Span Class="Badge PrimaryCaptionText PrimaryTextFillColorAccent SemiboldTextWeight">${ Form.Code }</Span>
                    <P Class="SemiboldTextWeight PrimaryBodyLarge">${ Form.Name }</P>
                    <P Class="PrimaryCaptionText SecondaryTextFillColor">${ Form.Area }</P>
                </Div>
                <Div Class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalItemsAlignment_Center">
                    <P Class="PrimaryCaptionText SemiboldTextWeight">Descargar formato en catálogo</P>
                    <Div Data-Icon="ArrowDownload" Data-Icon-Size="Default"></Div>
                </Div>
            </A>
        `).join('')
    }
}

const InitializeSampleRequestForm = () =>
{
    const TypeSelect = document.getElementById('RequestTypeSelect')
    const DynamicLabel = document.getElementById('ReqDynamicFieldLabel')
    const DynamicInput = document.getElementById('ReqDynamicFieldInput')
    const TargetEmailSpan = document.getElementById('ReqTargetEmailSpan')
    const SubmitButton = document.getElementById('SubmitSampleRequestButton')
    const FeedbackBox = document.getElementById('RequestFormFeedback')

    const ConfigByType = {
        ADICION: {
            Subject: 'SOLICITUD DE ANEXO DE ESTUDIOS',
            Email: 'dcelabtec@gmail.com',
            FieldLabel: 'Estudio y clave de estudio a anexar',
            Placeholder: 'Ej. Perfil Tiroideo Básico · Clave 3099'
        },
        CANCELACION: {
            Subject: 'CANCELACIÓN DE ESTUDIO',
            Email: 'dcelabtec@gmail.com',
            FieldLabel: 'Estudio a cancelar (Solo si no ha entrado a proceso)',
            Placeholder: 'Ej. Química Sanguínea de 33 elementos · Clave 2942'
        },
        DEVOLUCION_MUESTRA: {
            Subject: 'SOLICITUD DE DEVOLUCIÓN DE MUESTRA',
            Email: 'dcelabtec@gmail.com',
            FieldLabel: 'Tipo de muestra biológica requerida',
            Placeholder: 'Ej. Tubo suero refrigerado / Alícuota LCR'
        },
        DEVOLUCION_PATOLOGIA: {
            Subject: 'SOLICITUD DE LÁMINAS Y BLOQUES',
            Email: 'patologia.labtec@gmail.com',
            FieldLabel: 'Folio del paciente (indicado en el reporte emitido)',
            Placeholder: 'Ej. Folio 250513 0215 · Laminillas y bloque de parafina'
        }
    }

    TypeSelect?.addEventListener('change', () =>
    {
        const CurrentConfig = ConfigByType[TypeSelect.value] ?? ConfigByType.ADICION
        if (DynamicLabel) DynamicLabel.textContent = CurrentConfig.FieldLabel
        if (DynamicInput) DynamicInput.placeholder = CurrentConfig.Placeholder
        if (TargetEmailSpan) TargetEmailSpan.textContent = CurrentConfig.Email
        if (FeedbackBox) FeedbackBox.hidden = true
    })

    SubmitButton?.addEventListener('click', () =>
    {
        const ClientKey = document.getElementById('ReqClientKeyInput')?.value?.trim()
        const PatientName = document.getElementById('ReqPatientNameInput')?.value?.trim()
        const SentDate = document.getElementById('ReqSentDateInput')?.value
        const Authorizer = document.getElementById('ReqAuthorizerInput')?.value?.trim()
        const ExtraDetail = DynamicInput?.value?.trim()

        FeedbackBox.hidden = false

        if (!ClientKey || !PatientName || !SentDate || !Authorizer || !ExtraDetail)
        {
            FeedbackBox.className = 'InfoBar InfoBarError Layout_OrientationVertical Layout_Spacing080'
            FeedbackBox.innerHTML = `
                <P Class="PrimaryCaptionText SemiboldTextWeight">
                    Todos los campos son obligatorios para tramitar la solicitud ante recepción de muestras.
                </P>
            `
            return
        }

        const CurrentConfig = ConfigByType[TypeSelect.value] ?? ConfigByType.ADICION

        FeedbackBox.className = 'InfoBar InfoBarSuccess Layout_OrientationVertical Layout_Spacing080'
        FeedbackBox.innerHTML = `
            <P Class="PrimaryCaptionText SemiboldTextWeight">
                Solicitud generada con asunto "${ CurrentConfig.Subject }" para ${ CurrentConfig.Email } · Cliente: ${ ClientKey } · Paciente: ${ PatientName } · Autoriza: ${ Authorizer }.
            </P>
        `
    })
}

RenderLogisticsSections()
InitializeSampleRequestForm()
renderAllIcons()