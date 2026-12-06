import laboratoryData from './assets/data/Studios.Data.json' with { type: 'json' }
import certificationsData from './assets/data/Certifications.Data.json' with { type: 'json' }
import locationData from './assets/data/Locations.Data.json' with { type: 'json' }

import { renderCollection } from '/Utils/public-api.js'
import { renderAllIcons } from '/Utils/interfaceLoader.util.js'
import { createScrollPaginator } from '/Utils/pagination.util.js'

const featuredMedicalStudies = laboratoryData.Data.slice(0, 13)
const certificationsList = certificationsData.Data
const locationsList = locationData.Data
const itemsPerScrollStep = 2

const partnerAssociationsUrls = [
    'https://www.ssdrsimi.com.mx/',
    'https://www.falconmx.com/sitioweb/',
    'https://www.imss.gob.mx/',
    'https://www.gob.mx/issste',
    'https://olab.com.mx/'
]

const currencyNumberFormatter = new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
})

export const parseNumericValue = value =>
{
    if (typeof value === 'number') return value
    return Number(String(value ?? '').replace(/,/g, '').match(/\d+(\.\d+)?/)?.[0] ?? 0)
}

export const formatCurrencyValue = value =>
    currencyNumberFormatter.format(parseNumericValue(value))

export const formatPrice = value =>
    `MXN $${ formatCurrencyValue(value) }`

export const calculateStudyPricing = studyItem =>
{
    const basePrice = parseNumericValue(studyItem.Price)
    const promotionRate = Math.max(0, Math.min(1, parseNumericValue(studyItem.Promotion)))
    const discountPercentage = Math.round(promotionRate * 100)
    const discountAmount = basePrice * promotionRate
    const finalPrice = basePrice - discountAmount

    return {
        basePrice,
        promotionRate,
        discountPercentage,
        discountAmount,
        finalPrice
    }
}

const ensureStudyDialogContainer = () =>
{
    let dialog = document.getElementById('StudyInfoDialog')
    if (dialog) return dialog

    dialog = document.createElement('dialog')
    dialog.id = 'StudyInfoDialog'
    document.body.append(dialog)

    dialog.addEventListener('click', event =>
    {
        if (event.target === dialog || event.target.closest('#DismissStudyInfoDialog, #CloseStudyInfoButton'))
        {
            dialog.close()
        }
    })

    return dialog
}

export const showStudyDetailDialog = studyItem =>
{
    if (!studyItem) return

    const dialog = ensureStudyDialogContainer()
    const { basePrice, discountPercentage, finalPrice } = calculateStudyPricing(studyItem)

    const specificationRows = [
        { label: 'Categoría', value: studyItem.Category },
        { label: 'Tiempo de entrega', value: studyItem.TurnaroundTime },
        { label: 'Almacenamiento / Muestra', value: studyItem.Storage },
        { label: 'Tipo de muestra', value: studyItem.SampleType },
        { label: 'Volumen requerido', value: studyItem.Volume }
    ]

    const detailsListMarkup = specificationRows.map(row => `
        <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
            <p class="PrimaryBodyText SecondaryTextFillColor">${ row.label }</p>
            <p class="PrimaryBodyText SemiboldTextWeight">${ row.value ?? 'N/D' }</p>
        </div>
    `).join('')

    const priceMarkup = discountPercentage > 0
        ? `
            <h5 class="SemiboldTextWeight">
                $${ formatCurrencyValue(finalPrice) } MXN&nbsp;
                <span class="TertiaryTextFillColor StrikethroughText">$${ formatCurrencyValue(basePrice) }</span>
            </h5>
        `
        : `
            <h5 class="SemiboldTextWeight">$${ formatCurrencyValue(finalPrice) } MXN</h5>
        `

    const discountBadgeMarkup = discountPercentage > 0
        ? `<div class="Badge BadgeOnElement PrimaryBodyText SecondaryTextFillColor">${ discountPercentage }% de descuento</div>`
        : ''

    dialog.innerHTML = `
        <div class="ContainerWithStandardPadding CardItem CardItemHeader Layout_Spacing240 Layout_OrientationVertical">
            ${ discountBadgeMarkup }
            <div class="Layout_Spacing040 Layout_OrientationVertical">
                <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
                    <h5>${ studyItem.StudyName ?? 'Detalle del estudio' }</h5>

                    <button class="SubtleButton" id="DismissStudyInfoDialog" type="button">
                        <div data-icon="Dismiss" data-icon-size="Default"></div>
                    </button>
                </div>
                <p class="PrimaryTextFillColorAccent">${ studyItem.Code } · ${ studyItem.FullName ?? studyItem.StudyName }</p>
            </div>
            
            <p class="PrimaryBodyText SecondaryTextFillColor">${ studyItem.Indications ?? 'Sin indicaciones especiales de preparación.' }</p>
        </div>
        
        <div class="ContainerWithNoTopPadding Layout_OrientationVertical Layout_Spacing240">
            <div class="Layout_OrientationVertical Layout_Spacing080">
                ${ detailsListMarkup }
            </div>
            
            ${ priceMarkup }
        </div>
    `

    renderAllIcons()
    dialog.showModal()
}

export const createStudyCard = (studyItem, studyIndex, options = {}) =>
{
    const {
        showSelection = false,
        isSelected = false,
        onSelectionChange = null
    } = options

    const studyIdentifier = String(studyItem.Code ?? studyItem.Id ?? studyIndex)
    const { discountPercentage, finalPrice } = calculateStudyPricing(studyItem)
    const discountLabel = discountPercentage > 0 ? `· ${ discountPercentage }% de descuento` : ''

    const selectionCheckBoxMarkup = showSelection
        ? `
            <label class="CheckBox OnCard">
                <input type="checkbox"
                       name="Products"
                       id="StudyCheck_${ studyIdentifier }"
                       value="${ studyIdentifier }"
                       data-code="${ studyIdentifier }"
                       data-name="${ studyItem.StudyName }"
                       data-price="${ studyItem.Price }"
                       ${ isSelected ? 'checked' : '' }/>
                <div data-icon="CheckboxCheckedFilled" data-icon-size="Big"></div>
                <div data-icon="CheckboxUnchecked" data-icon-size="Big"></div>
            </label>
        `
        : ''

    const priceMarkup = discountPercentage > 0
        ? `
            <span>${ formatPrice(finalPrice) }</span>
            <span class="TertiaryTextFillColor StrikethroughText"> ${ formatPrice(studyItem.Price) }</span>
        `
        : `<span>${ formatPrice(finalPrice) }</span>`

    const card = document.createElement('div')
    card.className = `InteractuableCard Layout_OrientationVertical ${ isSelected ? 'IsCardSelected' : '' }`.trim()
    card.dataset.studyCode = studyIdentifier

    card.innerHTML = `
        ${ selectionCheckBoxMarkup }

        <div class="Layout_OrientationVertical Layout_Spacing480 CardItem CardItemHeader">
            <div class="Layout_OrientationVertical Layout_Spacing160">
                <div data-icon="${ studyItem.Icon }" data-icon-size="Big"></div>

                <div class="Layout_OrientationVertical Layout_Spacing200">
                    <div class="Layout_OrientationVertical Layout_Spacing040">
                        <div class="Layout_OrientationVertical Layout_Spacing080">
                            <p class="SemiboldTextWeight PrimaryBodyLarge">${ studyItem.StudyName }</p>
                            <p class="EllipsisIn1Line PrimaryCaptionText PrimaryTextFillColorAccent">
                                ${ studyItem.Code } · ${ studyItem.Category } ${ discountLabel }
                            </p>
                        </div>
                    </div>

                    <p class="PrimaryCaptionText SecondaryTextFillColor">${ studyItem.Indications }</p>
                </div>
            </div>
        </div>

        <div class="Layout_OrientationVertical Layout_Spacing080 CardItem CardItemContent">
            <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
                <p class="PrimaryCaptionText SecondaryTextFillColor">Tiempo de entrega</p>
                <p class="PrimaryCaptionText SemiboldTextWeight">${ studyItem.TurnaroundTime }</p>
            </div>

            <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
                <p class="PrimaryCaptionText SecondaryTextFillColor">Almacenamiento</p>
                <p class="PrimaryCaptionText SemiboldTextWeight">${ studyItem.Storage }</p>
            </div>
        </div>

        <div class="CardItem CardItemFooter Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalItemsAlignment_Center"
             data-index="${ studyIndex }">
            <p class="PrimaryCaptionText SemiboldTextWeight">${ priceMarkup }</p>
            <div data-icon="Open" data-icon-size="Default"></div>
        </div>
    `

    const checkBoxInput = card.querySelector('input[type="checkbox"]')
    if (checkBoxInput && typeof onSelectionChange === 'function')
    {
        checkBoxInput.checked = isSelected
        checkBoxInput.addEventListener('change', event =>
        {
            onSelectionChange(studyItem, event.target.checked, event)
        })
    }

    const cardFooter = card.querySelector('.CardItemFooter')
    cardFooter.addEventListener('click', event =>
    {
        event.stopPropagation()
        showStudyDetailDialog(studyItem)
    })

    return card
}

const renderBranchStates = () =>
{
    const statesContainer = document.getElementById('StatesContainer')
    if (!statesContainer) return

    statesContainer.innerHTML = locationsList.map((locationItem, index) => `
        <div class="Layout_OrientationVertical Layout_Spacing160 CardItem" data-location-index="${ index }">
            ${ locationItem.Location === 'Ciudad de México'
        ? '<div class="Badge BadgeOnElement_Right">Nuestra sede</div>'
        : ''
    }
            <div data-icon="Location" data-icon-size="Big"></div>

            <div class="Layout_OrientationVertical Layout_Spacing160">
                <p class="SemiboldTextWeight PrimaryBodyLarge">${ locationItem.Location }</p>
                <p class="PrimaryCaptionText SecondaryTextFillColor">${ locationItem.Direction }</p>
            </div>

            <div class="Layout_OrientationHorizontal Layout_HorizontalItemsAlignment_End"
                 data-icon="Open"
                 data-icon-size="Default"></div>
        </div>
    `).join('')
}

const ensureCertificationDialog = () =>
{
    const dialog = document.getElementById('CertificationInfoDialog')
    if (!dialog) return null

    if (!dialog.dataset.listenerBound)
    {
        dialog.dataset.listenerBound = 'true'
        dialog.addEventListener('click', event =>
        {
            if (event.target === dialog || event.target.closest('#DismissCertificationDialog, #CloseCertificationDialogButton'))
            {
                dialog.close()
            }
        })
    }

    return dialog
}

const showCertificationDialog = (certItem, certIndex) =>
{
    if (!certItem) return

    const dialog = ensureCertificationDialog()
    if (!dialog) return

    const imageElement = dialog.querySelector('#CertificationDialogImage')

    if (imageElement)
    {
        dialog.classList.remove('ImageHorizontal', 'ImageVertical')

        imageElement.src = `../../assets/images/certificate${ certIndex + 1 }.png`
        imageElement.alt = certItem.DocumentType

        imageElement.onload = () =>
        {
            const orientationClass = imageElement.naturalWidth > imageElement.naturalHeight
                ? 'ImageHorizontal'
                : 'ImageVertical'

            dialog.classList.add(orientationClass)
        }
    }

    renderAllIcons()
    dialog.showModal()
}

const createCertificationCard = (certItem, certIndex) =>
{
    const isPrimaryCert = certIndex === 0

    const leadIconMarkup = isPrimaryCert
        ? `<div data-icon="Trophy" data-icon-size="Big"></div>`
        : ''

    const badgeMarkup = isPrimaryCert
        ? `
            <div class="Badge BadgeRibbon BadgeOnElement_Right PrimaryCaptionText PrimaryTextFillColorAccent">
                Otorgado por ${ certItem.Issuer }
            </div>
        `
        : `
            <div class="Badge BadgeRibbon BadgeOnElement_Right PrimaryCaptionText PrimaryTextFillColorAccent">
                <div data-icon="RibbonStar" data-icon-size="Big"></div>
            </div>
        `

    const card = document.createElement('div')
    card.className = 'CardItem Layout_OrientationVertical Layout_Spacing240'
    card.dataset.certificationIndex = String(certIndex)

    card.innerHTML = `
        ${ badgeMarkup }

        <div class="Layout_OrientationVertical Layout_Spacing200">
            ${ leadIconMarkup }

            <div class="Layout_OrientationVertical Layout_Spacing120">
                <p class="SemiboldTextWeight PrimaryBodyLarge EllipsisIn1Line">
                    ${ certItem.Certification ?? certItem.DocumentType }
                </p>
            </div>
        </div>
      
        <div class="Layout_OrientationVertical Layout_Spacing080">
            <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween">
                <p class="PrimaryCaptionText SecondaryTextFillColor">Se obtuvo el</p>
                <p class="PrimaryCaptionText">${ certItem.Date }</p>
            </div>

            <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween">
                <p class="PrimaryCaptionText SecondaryTextFillColor">Documento</p>
                <p class="PrimaryCaptionText">${ certItem.DocumentType }</p>
            </div>
            
            <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween">
                <p class="PrimaryCaptionText SecondaryTextFillColor">Áreas avaladas</p>
                <p class="PrimaryCaptionText">${ certItem.MentionedAreas } especialidades</p>
            </div>
        </div>

        <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalItemsAlignment_Center">
            <p class="PrimaryCaptionText SemiboldTextWeight">Ver certificado</p>
            <div data-icon="Open" data-icon-size="Default"></div>
        </div>
    `

    card.addEventListener('click', () => showCertificationDialog(certItem, certIndex))

    return card
}

const initializeCertificationsSection = () =>
{
    const container = document.getElementById('Certifications')
    if (!container) return

    renderCollection({
        ContainerId: 'Certifications',
        Items: certificationsList,
        CreateItem: createCertificationCard,
        TrailingItems: [ document.createElement('div') ]
    })

    if (document.getElementById('CertificationsPreviousPage'))
    {
        createScrollPaginator({
            Container: '#Certifications',
            PreviousButton: '#CertificationsPreviousPage',
            NextButton: '#CertificationsNextPage',
            ItemsPerStep: itemsPerScrollStep
        })
    }
}

const renderFeaturedStudiesSection = () =>
{
    renderCollection({
        ContainerId: 'ProductsContainer',
        Items: featuredMedicalStudies,
        CreateItem: (studyItem, studyIndex) => createStudyCard(studyItem, studyIndex),
        TrailingItems: [ document.createElement('div') ]
    })

    createScrollPaginator({
        Container: '#ProductsContainer',
        PreviousButton: '#CatalogPreviousPage',
        NextButton: '#CatalogNextPage',
        ItemsPerStep: itemsPerScrollStep
    })
}

const renderPartnerAssociations = () =>
{
    const associationsContainer = document.getElementById('Associations')
    if (!associationsContainer) return

    associationsContainer.innerHTML = partnerAssociationsUrls.map((targetUrl, linkIndex) =>
    {
        const organizationNumber = linkIndex + 1

        return `
            <a href="${ targetUrl }" target="_blank" rel="noopener noreferrer">
                <img src="../../assets/images/institutions${ organizationNumber }.svg"
                     alt="Organización ${ organizationNumber }"/>
            </a>
        `
    }).join('')
}

const initializeCatalogPage = () =>
{
    if (document.getElementById('Associations'))
    {
        createScrollPaginator({
            Container: '#ProcessContainer',
            PreviousButton: '#ProcessPreviousPage',
            NextButton: '#ProcessNextPage',
            ItemsPerStep: itemsPerScrollStep
        })

        renderFeaturedStudiesSection()
        renderPartnerAssociations()
    }

    initializeCertificationsSection()
    renderBranchStates()
    renderAllIcons()
}

const dialogStep4 = document.getElementById('DeliveryTimesDialog')
const openButton = document.getElementById('OpenDeliveryDialogButton')

openButton?.addEventListener('click', () =>
{
    renderAllIcons()
    dialogStep4.showModal()
})

dialogStep4?.addEventListener('click', event =>
{
    if (event.target === dialogStep4 || event.target.closest('#DismissDeliveryTimesDialog, #AcknowledgeDeliveryDialog'))
    {
        dialogStep4.close()
    }
})

renderAllIcons()

initializeCatalogPage()