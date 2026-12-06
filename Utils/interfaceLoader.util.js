import { findIcon } from './icon.util.js'

const headerNavigationLinks = [
    { label: 'Catalogo', href: '/source/catalog/catalog.template.html' },
    { label: 'Certificaciones', href: '../index.html#CertificationsSection' },
    { label: 'Cobertura', href: '/source/location/location.template.html' },
    { label: 'Empleo', href: '#', action: 'OpenEmployeeDialog' }
]

const footerExploreLinks = [
    { label: 'Oportunidades de empleo', href: '#', action: 'OpenEmployeeDialog' },
    { label: 'Presencia en el país', href: '/source/location/location.template.html' },
    { label: 'Certificaciones de calidad', href: '../index.html#CertificationsSection' }
]

const footerCommunityLinks = [
    { label: 'Correo', href: 'mailto:ventas@labtec.com.mx' },
    { label: 'Teléfono', href: 'tel:5589870650' },
    { label: 'Facebook', href: 'https://www.facebook.com/laboratoriolabtec' },
    { label: 'WhatsApp', href: 'https://api.whatsapp.com/send?phone=5548095411+&text=Visit%C3%A9%20su%20sitio%20web%20y%20requiero%20mayor%20informaci%C3%B2n%20de%20sus%20servicios' }
]

const footerLegalLinks = [
    { label: 'Privacidad y seguridad', href: '#' },
    { label: 'Aviso de privacidad', href: '#' },
    { label: 'Términos de uso', href: '#' },
    { label: 'Legal', href: '#' },
    { label: 'Por Skov Developer • Skov Apps', href: 'https://github.com/skovdeveloper' }
]

const createFooterLinkColumnMarkup = (columnTitle, linksList) =>
{
    const linksMarkup = linksList.map(linkItem => `
        <a class="PrimaryCaptionText SecondaryTextFillColor"
           href="${ linkItem.href }"
           ${ linkItem.action ? `data-action="${ linkItem.action }"` : '' }>
            ${ linkItem.label }
        </a>
    `).join('')

    return `
        <div class="Layout_OrientationVertical Layout_Spacing200">
            <p class="PrimaryBodyText SemiboldTextWeight">${ columnTitle }</p>
            <div class="Layout_OrientationVertical Layout_Spacing200">
                ${ linksMarkup }
            </div>
        </div>
    `
}

export const renderHeaderInAllPages = () =>
{
    const headerElement = document.querySelector('header')
    if (!headerElement) return

    headerElement.classList.add(
        'Layout_OrientationHorizontal',
        'Layout_VerticalAlignment',
        'Layout_JustifySpaceBetween'
    )

    const navigationLinksMarkup = headerNavigationLinks.map(navItem => `
        <a class="PrimaryBodyText SecondaryTextFillColor"
           href="${ navItem.href }"
           ${ navItem.action ? `data-action="${ navItem.action }"` : '' }>
            ${ navItem.label }
        </a>
    `).join('')

    headerElement.innerHTML = `
        <a class="Layout_OrientationHorizontal Layout_Spacing120" href="/source/Main/Catalog.template.html">
            <img src="/assets/images/LabTecLogo.png" alt="LabTec Logo"/>
            <p class="PrimaryCaptionText">
                LabTec <span class="SecondaryTextFillColor">Laboratorio de análisis clínicos</span>
            </p>
        </a>

        <div class="Layout_OrientationHorizontal Layout_Spacing160">
            ${ navigationLinksMarkup }
        </div>
    `
}

export const renderFooterInAllPages = () =>
{
    const footerElement = document.querySelector('footer')
    if (!footerElement) return

    footerElement.classList.add(
        'Layout_OrientationVertical',
        'Layout_Spacing320'
    )

    const legalLinksMarkup = footerLegalLinks.map(legalItem => `
        <a class="PrimaryCaptionText SecondaryTextFillColor" href="${ legalItem.href }">
            ${ legalItem.label }
        </a>
    `).join('')

    footerElement.innerHTML = `
        <img class="FooterLogo" src="/assets/images/LabTecLogo.png" alt="LabTec Logo"/>

        <div class="Footer_InformationContainer_Primary Layout_Spacing640">
            <div class="Layout_OrientationVertical Layout_Spacing240">
                <p class="PrimaryBodyText SemiboldTextWeight">Contactar a ventas</p>

                <form class="Layout_OrientationVertical Layout_Spacing160">
                    <div class="Layout_OrientationVertical Layout_Spacing160">
                        <div class="Layout_OrientationVertical Layout_Spacing080">
                            <label for="FormInput_0" class="PrimaryCaptionText SecondaryTextFillColor">Nombre</label>
                            <input id="FormInput_0" type="text"/>
                        </div>

                        <div class="Input_GroupDouble Layout_Spacing120">
                            <div class="Layout_OrientationVertical Layout_Spacing080">
                                <label for="FormInput_1" class="PrimaryCaptionText SecondaryTextFillColor">Correo electrónico</label>
                                <input id="FormInput_1" type="email"/>
                            </div>

                            <div class="Layout_OrientationVertical Layout_Spacing080">
                                <label for="FormInput_2" class="PrimaryCaptionText SecondaryTextFillColor">Teléfono</label>
                                <input id="FormInput_2" type="tel"/>
                            </div>
                        </div>

                        <div class="Layout_OrientationVertical Layout_Spacing120">
                            <div class="Layout_OrientationVertical Layout_Spacing080">
                                <label for="FormInput_3" class="PrimaryCaptionText SecondaryTextFillColor">Comentarios o preguntas</label>
                                <textarea id="FormInput_3"></textarea>
                            </div>
                        </div>
                    </div>

                    <div>
                        <button type="submit">Enviar mensaje</button>
                    </div>
                </form>
            </div>

            <div class="Layout_OrientationHorizontal Layout_Spacing640">
                ${ createFooterLinkColumnMarkup('Empresa', footerExploreLinks) }
                ${ createFooterLinkColumnMarkup('Social', footerCommunityLinks) }
            </div>
        </div>

        <hr/>

        <div class="Layout_OrientationHorizontal Layout_VerticalAlignment Layout_JustifySpaceBetween">
            <div class="Layout_OrientationHorizontal Layout_VerticalAlignment Layout_Spacing120">
                <div data-icon="Globe" data-icon-size="Default"></div>
                <p class="PrimaryCaptionText SecondaryTextFillColor">Español/México</p>
            </div>

            <div class="Layout_OrientationHorizontal Layout_VerticalAlignment Layout_Spacing240">
                <div class="Layout_OrientationHorizontal Layout_Spacing160">
                    ${ legalLinksMarkup }
                </div>
                <p class="PrimaryCaptionText SecondaryTextFillColor">© LabTec 2026</p>
            </div>
        </div>
    `
}

export const renderAllIcons = () =>
{
    const svgNamespace = 'http://www.w3.org/2000/svg'
    const iconContainers = document.querySelectorAll('[data-icon]')

    iconContainers.forEach(containerElement =>
    {
        containerElement.classList.add('IconItem')

        const iconName = containerElement.dataset.icon
        const iconSize = containerElement.dataset.iconSize || 'Default'
        const iconPathData = findIcon(iconName)

        if (!iconPathData) return

        const svgElement = document.createElementNS(svgNamespace, 'svg')
        svgElement.setAttribute('class', `${ iconSize }IconRegular`)
        svgElement.setAttribute('role', 'img')
        svgElement.setAttribute('viewBox', '0 0 20 20')

        const pathElement = document.createElementNS(svgNamespace, 'path')
        pathElement.setAttribute('d', iconPathData)

        svgElement.appendChild(pathElement)
        containerElement.replaceChildren(svgElement)
    })
}

export const ensureEmployeeDialog = () =>
{
    let dialog = document.getElementById('EmployeeDialog')
    if (dialog) return dialog

    dialog = document.createElement('dialog')
    dialog.id = 'EmployeeDialog'
    dialog.innerHTML = `
        <div class="ContainerWithStandardPadding CardItem CardItemHeader Layout_Spacing240 Layout_OrientationVertical">
            <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalItemsAlignment_Center">
                <h5>Oportunidades laborales</h5>

                <button class="SubtleButton" id="DismissEmployeeDialog" type="button">
                    <div data-icon="Dismiss" data-icon-size="Default"></div>
                </button>
            </div>

            <p class="PrimaryBodyText SecondaryTextFillColor">
                Únete al equipo de LabTec. Completa tus datos y adjunta tu currículum para que nuestro departamento de
                talento evalúe tu perfil profesional.
            </p>
        </div>

        <div class="VerticalScroll ScrollableElement ContainerWithHorizontalPadding Layout_OrientationVertical Layout_Spacing160">
            <div class="Layout_OrientationVertical Layout_Spacing080" style="flex: 1;">
                <p class="PrimaryBodyText">Nombre(s)</p>
                <input id="EmployeeName"
                       type="text"
                       class="PrimaryBodyText"
                       placeholder="Norma Monserrat"
                       autocomplete="given-name"/>
            </div>

            <div class="Layout_OrientationHorizontal Layout_Spacing160">
                <div class="Layout_OrientationVertical Layout_Spacing080" style="flex: 1;">
                    <p class="PrimaryBodyText">Apellido paterno</p>
                    <input id="EmployeeLastName"
                           type="text"
                           class="PrimaryBodyText"
                           placeholder="Bustamante"
                           autocomplete="family-name"/>
                </div>

                <div class="Layout_OrientationVertical Layout_Spacing080" style="flex: 1;">
                    <p class="PrimaryBodyText">Apellido materno</p>
                    <input id="EmployeeMotherLastName"
                           type="text"
                           class="PrimaryBodyText"
                           placeholder="Laferte"
                           autocomplete="additional-name"/>
                </div>
            </div>

            <div class="Layout_Proportion6To4_Column Layout_Spacing160">
                <div class="Layout_OrientationVertical Layout_Spacing080" style="flex: 1;">
                    <p class="PrimaryBodyText">Correo electrónico</p>
                    <input id="EmployeeEmail"
                           type="email"
                           class="PrimaryBodyText"
                           placeholder="nombre@ejemplo.com"
                           autocomplete="email"/>
                </div>

                <div class="Layout_OrientationVertical Layout_Spacing080" style="flex: 1;">
                    <p class="PrimaryBodyText">Teléfono</p>
                    <input id="EmployeePhone"
                           type="tel"
                           class="PrimaryBodyText"
                           placeholder="10 dígitos"
                           autocomplete="tel"/>
                </div>
            </div>

            <div class="Layout_OrientationHorizontal Layout_Spacing160">
                <div class="Layout_OrientationVertical Layout_Spacing080" style="flex: 1;">
                    <p class="PrimaryBodyText">Puesto o área de interés</p>
                    <input id="EmployeePosition"
                           type="text"
                           class="PrimaryBodyText"
                           placeholder="Químico Analista, Recepción, Logística"
                           autocomplete="off"/>
                </div>

                <div class="Layout_OrientationVertical Layout_Spacing080" style="flex: 1;">
                    <p class="PrimaryBodyText">Estado de residencia</p>
                    <input id="EmployeeCity"
                           type="text"
                           class="PrimaryBodyText"
                           placeholder="Ej. Ciudad de México"
                           autocomplete="address-level2"/>
                </div>
            </div>

            <div class="Layout_OrientationVertical Layout_Spacing080" style="flex: 1;">
                <p class="PrimaryBodyText">Currículum</p>

                <label for="EmployeeResumeInput" id="EmployeeResumeDropzone"
                       class="InfoBar FileDropzone Layout_OrientationHorizontal Layout_VerticalItemsAlignment_Center Layout_JustifySpaceBetween Layout_Spacing120">
                    <div class="Layout_OrientationHorizontal Layout_VerticalItemsAlignment_Center Layout_Spacing120">
                        <div class="Layout_OrientationVertical Layout_Spacing040">
                            <p id="EmployeeResumeFileName" class="PrimaryBodyText SemiboldTextWeight">Seleccionar archivo PDF</p>
                            <p id="EmployeeResumeFileMeta" class="PrimaryCaptionText SecondaryTextFillColor">Formato PDF · Máximo 5 MB</p>
                        </div>
                    </div>

                    <div data-icon="ArrowUpload" data-icon-size="Default"></div>
                </label>

                <input id="EmployeeResumeInput"
                       type="file"
                       accept=".pdf,application/pdf"
                       hidden/>
            </div>

            <div class="Layout_OrientationVertical Layout_Spacing080" style="flex: 1;">
                <p class="PrimaryBodyText">Resumen profesional o mensaje adicional <span
                        class="SecondaryTextFillColor PrimaryCaptionText">(Opcional)</span></p>
                <textarea id="EmployeeCoverNote"
                          class="PrimaryBodyText"
                          rows="4"
                          placeholder="Comparte brevemente tu experiencia, especialidad o disponibilidad."></textarea>
            </div>
        </div>

        <div class="BottomCard ContainerWithStandardPadding CardItem CardItemFooter Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalItemsAlignment_Center">
            <button id="SubmitEmployeeApplication" class="AccentButton Width200" type="button">
                <p class="PrimaryBodyText">Enviar postulación</p>
            </button>
        </div>
    `

    document.body.appendChild(dialog)

    const resumeInput = dialog.querySelector('#EmployeeResumeInput')
    const resumeDropzone = dialog.querySelector('#EmployeeResumeDropzone')
    const resumeFileName = dialog.querySelector('#EmployeeResumeFileName')
    const resumeFileMeta = dialog.querySelector('#EmployeeResumeFileMeta')

    resumeInput.addEventListener('change', () =>
    {
        const file = resumeInput.files?.[0]

        if (!file)
        {
            resumeDropzone.classList.remove('HasFile')
            resumeFileName.textContent = 'Seleccionar archivo PDF'
            resumeFileMeta.textContent = 'Formato PDF · Máximo 5 MB'
            return
        }

        const sizeInMb = (file.size / (1024 * 1024)).toFixed(2)
        resumeDropzone.classList.add('HasFile')
        resumeFileName.textContent = file.name
        resumeFileMeta.textContent = `Documento PDF · ${ sizeInMb } MB`
    })

    dialog.addEventListener('click', event =>
    {
        if (event.target === dialog || event.target.closest('#DismissEmployeeDialog, #SubmitEmployeeApplication'))
        {
            dialog.close()
        }
    })

    renderAllIcons()

    return dialog
}

export const openEmployeeDialog = () =>
{
    const dialog = ensureEmployeeDialog()
    dialog.showModal()
}

const bindEmployeeDialogTriggers = () =>
{
    document.querySelectorAll('[data-action="OpenEmployeeDialog"]').forEach(triggerElement =>
    {
        triggerElement.addEventListener('click', event =>
        {
            event.preventDefault()
            openEmployeeDialog()
        })
    })
}

const target = document.querySelector('main')

target.insertAdjacentHTML('beforebegin', `<header></header>`)
target.insertAdjacentHTML('afterend', `<footer></footer>`)

renderHeaderInAllPages()
renderFooterInAllPages()
bindEmployeeDialogTriggers()
renderAllIcons()