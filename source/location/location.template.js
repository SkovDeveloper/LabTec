import locationData from '../../assets/data/Locations.Data.json' with { type: 'json' }
import { renderAllIcons } from '../../Utils/interfaceLoader.util.js'

function formatScheduleTime(time) {
    const hours = Math.floor(time)
    const minutes = Math.round((time - hours) * 60)

    return `${ hours.toString().padStart(2, '0') }:${ minutes.toString().padStart(2, '0') }`
}

function formatScheduleRange(range) {
    const [ start, end ] = range

    return `${ formatScheduleTime(start) } - ${ formatScheduleTime(end) }`
}

function formatSchedule(schedule) {
    const days = {
        Monday: 'Lunes',
        Tuesday: 'Martes',
        Wednesday: 'Miércoles',
        Thursday: 'Jueves',
        Friday: 'Viernes',
        Saturday: 'Sábado',
        Sunday: 'Domingo'
    }

    return Object.entries(schedule)
    .map(([ day, range ]) => {
        return `
                <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween">
                    <p class="PrimaryCaptionText SecondaryTextFillColor">${ days[ day ] }</p>
                    <p class="PrimaryCaptionText SemiboldTextWeight">${ formatScheduleRange(range) }</p>
                </div>
            `
    })
    .join('')
}

function formatBranchEmail(locationName) {
    const slug = locationName
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '')
    return `contacto.${ slug }@labtec.com.mx`
}

function ensureLocationDialog() {
    let dialog = document.getElementById('LocationDialog')
    if (dialog) return dialog

    dialog = document.createElement('dialog')
    dialog.className = 'LocationDialog'
    dialog.id = 'LocationDialog'
    dialog.innerHTML = `
        <div class="ContainerWithStandardPadding CardItem CardItemHeader Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
            <h5 id="LocationDialogTitle"></h5>

            <button class="SubtleButton" id="DismissLocationDialog" type="button">
                <div data-icon="Dismiss" data-icon-size="Default"></div>
            </button>
        </div>

        <div class="ContainerWithStandardPadding DialogContent">
            <div class="Layout_OrientationVertical Layout_Spacing240">

                <p id="LocationDialogDirection" class="PrimaryBodyText"></p>
                <div id="LocationDialogSchedule" class="Layout_OrientationVertical Layout_Spacing080"></div>

                <div class="Layout_OrientationHorizontal Layout_Spacing080">
                    <a id="LocationDialogPhone" class="Layout_OrientationHorizontal Layout_VerticalAlignment Layout_Spacing080">
                        <button class="SecondaryButton" data-icon="Call" data-icon-size="Default"></button>
                    </a>

                    <a id="LocationDialogEmail" class="Layout_OrientationHorizontal Layout_VerticalAlignment Layout_Spacing080">
                        <button class="SecondaryButton" data-icon="Mail" data-icon-size="Default"></button>
                    </a>
                </div>

            </div>
            
            <div class="" style="flex: 1; min-width: 300px;">
                <iframe id="LocationDialogMap" width="100%" height="100%" style="border: 0; min-height: 250px; border-radius: 8px;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            </div>
        </div>
    `

    document.body.appendChild(dialog)

    dialog.querySelector('#DismissLocationDialog').addEventListener('click', () => {
        dialog.close()
    })

    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close()
    })

    return dialog
}

export function openLocationDialogByItem(item) {
    if (!item) return

    const dialog = ensureLocationDialog()
    const mapQuery = encodeURIComponent(`${ item.Direction }, ${ item.Location }, México`)

    const phone = dialog.querySelector('#LocationDialogPhone')
    const email = dialog.querySelector('#LocationDialogEmail')

    dialog.querySelector('#LocationDialogTitle').textContent = item.Location

    dialog.querySelector('#LocationDialogMap').src =
        `https://www.google.com/maps?q=${ mapQuery }&output=embed`

    dialog.querySelector('#LocationDialogDirection').textContent = item.Direction

    dialog.querySelector('#LocationDialogSchedule').innerHTML =
        formatSchedule(item.Schedule)

    phone.href = `tel:${ item.Phone.replace(/\s+/g, '') }`

    const branchEmail = item.Email || formatBranchEmail(item.Location)

    email.href = `mailto:${ branchEmail }`

    renderAllIcons()
    dialog.showModal()
}

function renderLocationsGrid() {
    const gridContainer = document.getElementById('BranchesGrid')
    if (!gridContainer) return

    gridContainer.innerHTML = ''

    locationData.Data.forEach((item, index) => {
        const card = document.createElement('div')
        card.className = 'Layout_OrientationVertical Layout_Spacing160 CardItem'
        card.setAttribute('data-location-index', index)

        const badge = item.Location !== 'Ciudad de México' ? '' : `
            <div class="Badge BadgeOnElement_Right">
                Sede principal
            </div>
        `

        card.innerHTML = `
            <div data-icon="Location" data-icon-size="Big"></div>
            ${ badge }
            <div class="Layout_OrientationVertical Layout_Spacing160">
                <p class="SemiboldTextWeight PrimaryBodyLarge">${ item.Location }</p>
                <p class="PrimaryCaptionText SecondaryTextFillColor">${ item.Direction }</p>
            </div>

            <div class="Layout_OrientationHorizontal Layout_HorizontalItemsAlignment_End"
                 data-icon="Open"
                 data-icon-size="Default"></div>
        `

        card.addEventListener('click', () => openLocationDialogByItem(item))
        gridContainer.appendChild(card)
    })

    renderAllIcons()
}

function bindCatalogShortcuts() {
    document.querySelectorAll('[data-location-index]').forEach((card) => {
        if (card.parentElement?.id === 'BranchesGrid') return

        card.addEventListener('click', () => {
            const index = Number(card.getAttribute('data-location-index'))
            const item = locationData.Data[ index ]
            if (item) openLocationDialogByItem(item)
        })
    })

    const mainLocationButton = document.getElementById('MainLocationButton')
    if (mainLocationButton) {
        mainLocationButton.addEventListener('click', () => {
            const cdmxItem = locationData.Data.find((loc) =>
                loc.Location.toLowerCase().includes('ciudad de méxico') ||
                loc.Location.toLowerCase().includes('cdmx')
            )
            openLocationDialogByItem(cdmxItem)
        })
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderLocationsGrid()
    bindCatalogShortcuts()
})