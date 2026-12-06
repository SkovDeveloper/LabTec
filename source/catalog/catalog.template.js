import laboratoryData from '../../assets/data/Studios.Data.json' with { type: 'json' }
import accountsData from '../../assets/data/Accounts.Data.json' with { type: 'json' }
import patientsData from '../../assets/data/Patients.Data.json' with { type: 'json' }

import {
    createStudyCard, showStudyDetailDialog, calculateStudyPricing, formatCurrencyValue, parseNumericValue
} from '../../main.js'

import { renderAllIcons } from '/Utils/interfaceLoader.util.js'
import { createPaginator } from '/Utils/pagination.util.js'

const sessionStorageKey = 'LabTec_ActiveDoctorSession'

const medicalStudies = laboratoryData.Data
const doctorAccounts = Array.isArray(accountsData.Data) ? accountsData.Data : (Array.isArray(accountsData) ? accountsData : [])
const registeredPatients = Array.isArray(patientsData.Data) ? patientsData.Data : (Array.isArray(patientsData) ? patientsData : [])

const totalStudiesCount = medicalStudies.length
const totalOffersCount = medicalStudies.filter(studyItem => Number(studyItem.Promotion) > 0).length
const itemsPerPage = 8

const catalogTitle = document.getElementById('CatalogTitle')
const studySummary = document.getElementById('StudySummary')
const productsContainer = document.getElementById('ProductsContainer')
const studyFilterInput = document.getElementById('StudyFilter')
const emptyResultsContainer = document.getElementById('EmptyResults')
const previousPageButton = document.getElementById('PreviousPage')
const nextPageButton = document.getElementById('NextPage')

const orderActionButton = document.getElementById('OrderActionButton')
const orderActionButtonIcon = document.getElementById('OrderActionButtonIcon')
const orderActionButtonText = document.getElementById('OrderActionButtonText')
const orderNextButton = document.getElementById('OrderNextButton')

const filterButton = document.getElementById('FilterButton')
const filterFlyout = document.getElementById('FilterFlyout')
const filterCategoriesList = document.getElementById('FilterCategoriesList')

const sortButton = document.getElementById('SortButton')
const sortFlyout = document.getElementById('SortFlyout')

const formatIntegerCount = value => Number(value ?? 0).toLocaleString('es-MX', {
    minimumFractionDigits: 0, maximumFractionDigits: 0
})

const normalizeText = value => String(value ?? '')
.normalize('NFD')
.replace(/[\u0300-\u036f]/g, '')
.toLocaleLowerCase('es-MX')
.trim()

const getStudyCode = (studyItem, fallbackIndex) => studyItem.Code ?? studyItem.Id ?? studyItem.StudyCode ?? studyItem.StudyName ?? fallbackIndex

const getSearchableText = studyItem => normalizeText(Object.values(studyItem)
.filter(value => value !== null && value !== undefined && [ 'string', 'number', 'boolean' ].includes(typeof value))
.join(' '))

const calculateOrderTotals = studiesList => studiesList.reduce((accumulator, studyItem) => {
    const {
        basePrice, discountAmount, finalPrice
    } = calculateStudyPricing(studyItem)
    accumulator.netTotal += basePrice
    accumulator.discountTotal += discountAmount
    accumulator.finalTotal += finalPrice
    return accumulator
}, { netTotal: 0, discountTotal: 0, finalTotal: 0 })

const normalizeDoctorAccount = rawAccount => {
    if (!rawAccount) return null

    return {
        doctorName: rawAccount.DoctorName ?? rawAccount.Name ?? rawAccount.Nombre ?? rawAccount.nombre ?? rawAccount.User ?? '',
        password: String(rawAccount.Password ?? rawAccount.Contrasena ?? rawAccount.Contraseña ?? rawAccount.password ?? ''),
        originLaboratory: rawAccount.OriginLaboratory ?? rawAccount.Laboratory ?? rawAccount.LaboratorioDeProcedencia ?? rawAccount.laboratorioDeProcedencia ?? rawAccount.Laboratorio ?? ''
    }
}

const normalizePatientRecord = rawPatient => {
    if (!rawPatient) return null

    return {
        id: String(rawPatient.Id ?? rawPatient.id ?? ''),
        uuid: String(rawPatient.Uuid ?? rawPatient.UUID ?? rawPatient.uuid ?? ''),
        patientName: rawPatient.PatientName ?? rawPatient.Name ?? rawPatient.Nombre ?? rawPatient.nombre ?? '',
        originLaboratory: rawPatient.OriginLaboratory ?? rawPatient.Laboratory ?? rawPatient.LaboratorioDeProcedencia ?? rawPatient.laboratorioDeProcedencia ?? rawPatient.Laboratorio ?? ''
    }
}

const loadDoctorSessionFromStorage = () => {
    try {
        const storedRaw = localStorage.getItem(sessionStorageKey)
        if (!storedRaw) return null

        const parsedSession = JSON.parse(storedRaw)
        if (parsedSession && parsedSession.doctorName && parsedSession.originLaboratory) {
            return parsedSession
        }
    } catch {
        localStorage.removeItem(sessionStorageKey)
    }

    return null
}

const saveDoctorSessionToStorage = doctorProfile => {
    try {
        localStorage.setItem(sessionStorageKey, JSON.stringify({
            doctorName: doctorProfile.doctorName, originLaboratory: doctorProfile.originLaboratory
        }))
    } catch {
    }
}

const authenticateDoctor = (typedDoctorName, typedPassword) => {
    const normalizedInputName = normalizeText(typedDoctorName)
    if (!normalizedInputName || !typedPassword) return null

    for (const rawAccount of doctorAccounts) {
        const account = normalizeDoctorAccount(rawAccount)
        if (!account) continue

        const nameMatches = normalizeText(account.doctorName) === normalizedInputName
        const passwordMatches = account.password === String(typedPassword)

        if (nameMatches && passwordMatches) {
            return {
                doctorName: account.doctorName, originLaboratory: account.originLaboratory
            }
        }
    }

    return null
}

const verifyPatientForDoctor = (typedQuery, activeDoctor) => {
    const normalizedQuery = normalizeText(typedQuery)
    if (!normalizedQuery) {
        return { status: 'Empty', patient: null }
    }

    let foundPatient = null

    for (const rawPatient of registeredPatients) {
        const patient = normalizePatientRecord(rawPatient)
        if (!patient) continue

        const matchesName = patient.patientName && normalizeText(patient.patientName) === normalizedQuery
        const matchesId = patient.id && normalizeText(patient.id) === normalizedQuery
        const matchesUuid = patient.uuid && normalizeText(patient.uuid) === normalizedQuery

        if (matchesName || matchesId || matchesUuid) {
            foundPatient = patient
            break
        }
    }

    if (!foundPatient) {
        return { status: 'NotFound', patient: null }
    }

    const doctorLab = normalizeText(activeDoctor?.originLaboratory)
    const patientLab = normalizeText(foundPatient.originLaboratory)

    if (doctorLab !== patientLab) {
        return { status: 'LabMismatch', patient: foundPatient }
    }

    return { status: 'Verified', patient: foundPatient }
}

const defaultCatalogTitle = catalogTitle?.textContent?.trim() || 'Catálogo en línea'
const defaultCatalogSummary = `Contamos con ${ formatIntegerCount(totalStudiesCount) } estudios y ${ formatIntegerCount(totalOffersCount) } descuentos disponibles`

if (studySummary) {
    studySummary.textContent = defaultCatalogSummary
}

let currentCategory = 'All'
let currentSortBy = 'Code'
let currentSortDirection = 'Asc'
let currentPromotionOnly = false
let isSelectionModeActive = false

let currentLoggedDoctor = loadDoctorSessionFromStorage()
let currentPatientName = ''
let verifiedPatientRecord = null

let filteredStudies = [ ...medicalStudies ]
const selectedStudiesMap = new Map()

export const getSelectedStudies = () => Array.from(selectedStudiesMap.values())
export const showStudyInfoDialog = studyItem => showStudyDetailDialog(studyItem)

const ensureLoginDialogContainer = () => {
    let dialog = document.getElementById('LoginDialog')
    if (dialog) return dialog

    dialog = document.createElement('dialog')
    dialog.id = 'LoginDialog'
    dialog.className = 'LoginDialog'
    document.body.append(dialog)

    dialog.addEventListener('click', event => {
        if (event.target === dialog || event.target.closest('#DismissLoginDialog')) {
            dialog.close()
        }
    })

    return dialog
}

const ensurePatientDialogContainer = () => {
    let dialog = document.getElementById('PatientDialog')
    if (dialog) return dialog

    dialog = document.createElement('dialog')
    dialog.id = 'PatientDialog'
    dialog.className = 'PatientDialog'
    document.body.append(dialog)

    dialog.addEventListener('click', event => {
        if (event.target === dialog || event.target.closest('#DismissPatientDialog')) {
            dialog.close()
        }
    })

    return dialog
}

const openLoginDialog = () => {
    const dialog = ensureLoginDialogContainer()

    dialog.innerHTML = `
        <div class="Layout_OrientationVertical Layout_Spacing240">
            <div class="Layout_Spacing240 Layout_OrientationVertical">
                <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
                    <h5>Iniciar sesión</h5>

                    <button class="SubtleButton" id="DismissLoginDialog" type="button">
                        <div data-icon="Dismiss" data-icon-size="Default"></div>
                    </button>
                </div>

                <p class="PrimaryBodyText SecondaryTextFillColor">
                    Te damos la bienvenida a LabTec. Inicia sesión con tu cuenta institucional y lleva la gestión de tus órdenes
                    clínicas al estándar más alto.
                </p>
            </div>

            <div class="Layout_OrientationHorizontal Layout_Spacing160">
                <div class="Layout_OrientationVertical Layout_Spacing080" style="flex: 1;">
                    <p class="PrimaryBodyText">Médico titular</p>
                    <input id="LoginUserInput"
                           type="text"
                           class="PrimaryBodyText"
                           placeholder="Nombre completo del médico"
                           autocomplete="off"/>
                </div>

                <div class="Layout_OrientationVertical Layout_Spacing080" style="flex: 1;">
                    <p class="PrimaryBodyText">Contraseña</p>
                    <input id="LoginPasswordInput"
                           type="password"
                           class="PrimaryBodyText"
                           placeholder="••••••"/>
                </div>
            </div>

            <div id="LoginStatusFeedback" hidden></div>

            <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
                <button id="ConfirmLoginButton" class="Width200" type="button">
                    <p class="PrimaryBodyText">Aceptar</p>
                </button>
            </div>
        </div>
    `

    const userInput = dialog.querySelector('#LoginUserInput')
    const passwordInput = dialog.querySelector('#LoginPasswordInput')
    const confirmButton = dialog.querySelector('#ConfirmLoginButton')
    const feedbackBox = dialog.querySelector('#LoginStatusFeedback')

    const attemptAuthentication = () => {
        const typedUser = userInput?.value?.trim() ?? ''
        const typedPassword = passwordInput?.value ?? ''

        const authenticatedDoctor = authenticateDoctor(typedUser, typedPassword)

        if (!authenticatedDoctor) {
            if (feedbackBox) {
                feedbackBox.hidden = false
                feedbackBox.className = 'InfoBar InfoBarError Layout_OrientationHorizontal Layout_VerticalAlignment Layout_Spacing120'
                feedbackBox.innerHTML = `
                    <p class="PrimaryCaptionText SemiboldTextWeight">
                        Credenciales inválidas. Verifica tu nombre de médico titular y contraseña.
                    </p>
                `
            }
            return
        }

        currentLoggedDoctor = authenticatedDoctor
        saveDoctorSessionToStorage(authenticatedDoctor)

        dialog.close()
        openPatientDialog()
    }

    confirmButton?.addEventListener('click', attemptAuthentication)

    const handleKeydown = event => {
        if (event.key === 'Enter') {
            event.preventDefault()
            attemptAuthentication()
        }
    }

    userInput?.addEventListener('keydown', handleKeydown)
    passwordInput?.addEventListener('keydown', handleKeydown)

    renderAllIcons()
    dialog.showModal()
    userInput?.focus()
}

const openPatientDialog = () => {
    if (!currentLoggedDoctor) {
        currentLoggedDoctor = loadDoctorSessionFromStorage()
    }

    if (!currentLoggedDoctor) {
        openLoginDialog()
        return
    }

    verifiedPatientRecord = null

    const dialog = ensurePatientDialogContainer()

    dialog.innerHTML = `
        <div class="ContainerWithStandardPadding Layout_OrientationVertical Layout_Spacing240">
            <div class="Layout_Spacing160 Layout_OrientationVertical">
                <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
                    <h5>Datos de la solicitud</h5>

                    <button class="SubtleButton" id="DismissPatientDialog" type="button">
                        <div data-icon="Dismiss" data-icon-size="Default"></div>
                    </button>
                </div>

                <p class="PrimaryBodyText SecondaryTextFillColor">
                    Has iniciado sesión como <span class="SemiboldTextWeight">${ currentLoggedDoctor.doctorName }</span> en
                    representación de <span class="SemiboldTextWeight">${ currentLoggedDoctor.originLaboratory }</span>. Para comenzar a
                    integrar la orden clínica, ingresa el nombre completo, ID o UUID del paciente.
                </p>
            </div>

            <div class="Layout_Proportion6To4_Column Layout_OrientationVertical Layout_Spacing200">
                <div class="Layout_OrientationVertical Layout_Spacing080">
                    <p class="PrimaryBodyText SemiboldTextWeight">Nombre, ID o UUID del paciente</p>
                    <input id="PatientNameInput"
                           type="text"
                           class="PrimaryBodyText"
                           placeholder="Ej. Carlos Alejandro Mendoza Ruiz o PAC-1001"
                           autocomplete="off"/>
                </div>

                <button id="VerifyPatientButton" class="SecondaryButton" type="button">Comprobar</button>
            </div>

            <div id="PatientVerificationFeedback" hidden></div>

            <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
                <button id="ContinuePatientButton" class="Width200" type="button" disabled>
                    <p class="PrimaryBodyText">Continuar</p>
                </button>
            </div>
        </div>
    `

    const patientInput = dialog.querySelector('#PatientNameInput')
    const verifyButton = dialog.querySelector('#VerifyPatientButton')
    const feedbackContainer = dialog.querySelector('#PatientVerificationFeedback')
    const continueButton = dialog.querySelector('#ContinuePatientButton')

    const validatePatientRecord = () => {
        const typedQuery = patientInput?.value?.trim() ?? ''
        const { status, patient } = verifyPatientForDoctor(typedQuery, currentLoggedDoctor)

        feedbackContainer.hidden = false

        if (status === 'Verified' && patient) {
            verifiedPatientRecord = patient
            continueButton.disabled = false
            feedbackContainer.className = 'InfoBar InfoBarSuccess Layout_OrientationHorizontal Layout_VerticalAlignment Layout_Spacing120'
            feedbackContainer.innerHTML = `
                <p class="PrimaryCaptionText SemiboldTextWeight">
                    Expediente validado: ${ patient.patientName } · ${ patient.originLaboratory } (ID: ${ patient.id || patient.uuid }).
                </p>
            `
            return
        }

        verifiedPatientRecord = null
        continueButton.disabled = true
        feedbackContainer.className = 'InfoBar InfoBarError Layout_OrientationHorizontal Layout_VerticalAlignment Layout_Spacing120'

        if (status === 'LabMismatch' && patient) {
            feedbackContainer.innerHTML = `
                <p class="PrimaryCaptionText SemiboldTextWeight">
                    Acceso restringido: El paciente ${ patient.patientName } pertenece a ${ patient.originLaboratory }. Tu cuenta solo puede emitir órdenes para pacientes de ${ currentLoggedDoctor.originLaboratory }.
                </p>
            `
            return
        }

        feedbackContainer.innerHTML = `
            <p class="PrimaryCaptionText SemiboldTextWeight">
                No se encontró ningún paciente registrado con ese nombre, ID o UUID en el padrón.
            </p>
        `
    }

    patientInput?.addEventListener('input', () => {
        verifiedPatientRecord = null
        continueButton.disabled = true
        feedbackContainer.hidden = true
    })

    patientInput?.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
            event.preventDefault()
            if (!continueButton.disabled && verifiedPatientRecord) {
                startStudySelectionWithPatient()
            }
            else {
                validatePatientRecord()
            }
        }
    })

    verifyButton?.addEventListener('click', validatePatientRecord)

    continueButton?.addEventListener('click', () => {
        if (!verifiedPatientRecord) return
        startStudySelectionWithPatient()
    })

    renderAllIcons()
    dialog.showModal()
    patientInput?.focus()
}

const startOrderingFlow = () => {
    const activeSession = loadDoctorSessionFromStorage()

    if (activeSession) {
        currentLoggedDoctor = activeSession
        openPatientDialog()
    }
    else {
        openLoginDialog()
    }
}

const startStudySelectionWithPatient = () => {
    if (!verifiedPatientRecord) return

    currentPatientName = verifiedPatientRecord.patientName

    const dialog = document.getElementById('PatientDialog')
    dialog?.close()

    isSelectionModeActive = true
    selectedStudiesMap.clear()
    updateSelectionInterface()
    studiesPaginator.render()
}

const handleStudySelectionChange = (studyItem, isChecked, event) => {
    const studyKey = String(getStudyCode(studyItem, studyItem.StudyName))

    if (isChecked) {
        selectedStudiesMap.set(studyKey, studyItem)
    }
    else {
        selectedStudiesMap.delete(studyKey)
    }

    const cardElement = event?.target?.closest('[data-study-code]')
    if (cardElement) {
        cardElement.classList.toggle('IsCardSelected', isChecked)
    }

    updateSelectionInterface()
}

const studiesPaginator = createPaginator({
    container: productsContainer,
    previousButton: previousPageButton,
    nextButton: nextPageButton,
    emptyElement: emptyResultsContainer,
    items: filteredStudies,
    itemsPerPage,
    createItem: (studyItem, globalIndex) => {
        const studyKey = String(getStudyCode(studyItem, globalIndex))

        return createStudyCard(studyItem, globalIndex, {
            showSelection: isSelectionModeActive,
            isSelected: selectedStudiesMap.has(studyKey),
            onSelectionChange: handleStudySelectionChange
        })
    }
})

const updateSelectionInterface = () => {
    const selectedList = getSelectedStudies()
    const selectedCount = selectedList.length
    const totals = calculateOrderTotals(selectedList)

    if (orderActionButton && orderActionButtonText && orderActionButtonIcon) {
        orderActionButton.setAttribute('aria-pressed', String(isSelectionModeActive))
        orderActionButton.classList.toggle('IsSelectionActive', isSelectionModeActive)

        orderActionButtonText.textContent = isSelectionModeActive ? 'Cancelar' : 'Solicitar estudios'

        const targetIcon = isSelectionModeActive ? 'Dismiss' : 'ClipboardTaskAdd'
        if (orderActionButtonIcon.getAttribute('data-icon') !== targetIcon) {
            orderActionButtonIcon.setAttribute('data-icon', targetIcon)
            orderActionButtonIcon.removeAttribute('data-icon-loaded')
            orderActionButtonIcon.replaceChildren()
        }
    }

    if (orderNextButton) {
        orderNextButton.hidden = !(isSelectionModeActive && selectedCount > 0)
    }

    if (catalogTitle && studySummary) {
        if (isSelectionModeActive) {
            if (selectedCount > 0) {
                catalogTitle.textContent = selectedCount === 1 ? '1 estudio seleccionado' : `${ formatIntegerCount(selectedCount) } estudios seleccionados`

                studySummary.textContent = `Paciente: ${ currentPatientName } · Total: $${ formatCurrencyValue(totals.finalTotal) } MXN`
            }
            else {
                catalogTitle.textContent = `Solicitud para ${ currentPatientName }`
                studySummary.textContent = `Médico: ${ currentLoggedDoctor?.doctorName ?? '' } · Selecciona los estudios clínicos`
            }
        }
        else {
            catalogTitle.textContent = defaultCatalogTitle
            studySummary.textContent = defaultCatalogSummary
        }
    }

    renderAllIcons()

    window.dispatchEvent(new CustomEvent('StudyOrderSelectionChange', {
        detail: {
            isSelectionModeActive,
            doctor: currentLoggedDoctor,
            patient: verifiedPatientRecord,
            patientName: currentPatientName,
            selectedStudies: selectedList,
            totalCount: selectedCount,
            netTotal: totals.netTotal,
            discountTotal: totals.discountTotal,
            totalAmount: totals.finalTotal
        }
    }))
}

const resetSelectionProcess = () => {
    isSelectionModeActive = false
    currentPatientName = ''
    verifiedPatientRecord = null
    selectedStudiesMap.clear()
    updateSelectionInterface()
    studiesPaginator.render()
}

const showOrderSummaryAlert = () => {
    const selectedList = getSelectedStudies()
    if (selectedList.length === 0) return

    const { netTotal, discountTotal, finalTotal } = calculateOrderTotals(selectedList)

    const patientName = currentPatientName || 'Paciente'
    const doctorName = currentLoggedDoctor?.doctorName || 'Médico acreditado'
    const labName = currentLoggedDoctor?.originLaboratory || 'Laboratorio de referencia LabTec'

    const itemsLines = selectedList.map((studyItem, index) => {
        const { finalPrice } = calculateStudyPricing(studyItem)
        return `${ index + 1 }. ${ studyItem.StudyName } - MXN $${ formatCurrencyValue(finalPrice) }`
    }).join('\n')

    const summaryMessage = [
        'RESUMEN DE SOLICITUD CLÍNICA',
        `Paciente: ${ patientName }`,
        `Médico: ${ doctorName }`,
        `Laboratorio: ${ labName }`,
        '',
        `Estudios seleccionados (${ formatIntegerCount(selectedList.length) }):`,
        itemsLines,
        '',
        `Subtotal base: MXN $${ formatCurrencyValue(netTotal) }`,
        `Descuento institucional: - MXN $${ formatCurrencyValue(discountTotal) }`,
        `Total a pagar: MXN $${ formatCurrencyValue(finalTotal) }`
    ].join('\n')

    alert(summaryMessage)
    resetSelectionProcess()
}

const compareStudies = (itemA, itemB) => {
    let comparison = 0

    if (currentSortBy === 'Price') {
        comparison = parseNumericValue(itemA.Price) - parseNumericValue(itemB.Price)
    }
    else if (currentSortBy === 'TurnaroundTime') {
        comparison = parseNumericValue(itemA.TurnaroundTime) - parseNumericValue(itemB.TurnaroundTime)
    }
    else if (currentSortBy === 'Promotion') {
        comparison = parseNumericValue(itemA.Promotion) - parseNumericValue(itemB.Promotion)
    }
    else {
        const codeA = String(getStudyCode(itemA, ''))
        const codeB = String(getStudyCode(itemB, ''))

        comparison = codeA.localeCompare(codeB, 'es-MX', { numeric: true, sensitivity: 'base' })
    }

    return currentSortDirection === 'Asc' ? comparison : -comparison
}

const populateDynamicCategories = () => {
    if (!filterCategoriesList) return

    const existingCategories = new Set(Array.from(filterCategoriesList.querySelectorAll('[data-category]'))
    .map(button => normalizeText(button.dataset.category)))

    const newCategoryButtonsMarkup = []

    medicalStudies.forEach(studyItem => {
        if (!studyItem.Category) return

        const normalizedCategory = normalizeText(studyItem.Category)

        if (!existingCategories.has(normalizedCategory)) {
            existingCategories.add(normalizedCategory)

            newCategoryButtonsMarkup.push(`
                <button type="button"
                        class="SubtleButton FlyoutOption"
                        data-category="${ studyItem.Category }">
                    <span class="FlyoutDot"></span>
                    <div data-icon="Tag" data-icon-size="Default"></div>
                    <span class="PrimaryBodyText">${ studyItem.Category }</span>
                </button>
            `)
        }
    })

    if (newCategoryButtonsMarkup.length > 0) {
        filterCategoriesList.insertAdjacentHTML('beforeend', newCategoryButtonsMarkup.join(''))
    }
}

const applyFiltersAndSorting = () => {
    const searchTerm = normalizeText(studyFilterInput?.value)
    const normalizedSelectedCategory = normalizeText(currentCategory)

    filteredStudies = medicalStudies.filter(studyItem => {
        const matchesSearch = !searchTerm || getSearchableText(studyItem).includes(searchTerm)
        const matchesCategory = currentCategory === 'All' || normalizeText(studyItem.Category) === normalizedSelectedCategory
        const matchesPromotion = !currentPromotionOnly || Number(studyItem.Promotion) > 0

        return matchesSearch && matchesCategory && matchesPromotion
    })

    filteredStudies.sort(compareStudies)
    studiesPaginator.setItems(filteredStudies, true)
}

const closeAllFlyouts = () => {
    if (filterFlyout) filterFlyout.hidden = true
    if (sortFlyout) sortFlyout.hidden = true
    filterButton?.setAttribute('aria-expanded', 'false')
    sortButton?.setAttribute('aria-expanded', 'false')
}

const toggleFlyout = (targetFlyout, targetButton) => {
    if (!targetFlyout || !targetButton) return

    const willOpen = targetFlyout.hidden
    closeAllFlyouts()

    if (willOpen) {
        targetFlyout.hidden = false
        targetButton.setAttribute('aria-expanded', 'true')
    }
}

const bindCatalogEvents = () => {
    orderActionButton?.addEventListener('click', () => {
        if (isSelectionModeActive) {
            resetSelectionProcess()
        }
        else {
            startOrderingFlow()
        }
    })

    orderNextButton?.addEventListener('click', showOrderSummaryAlert)

    productsContainer?.addEventListener('click', event => {
        const cardElement = event.target.closest('[data-study-code]')
        if (!cardElement) return

        const studyCode = cardElement.getAttribute('data-study-code')
        const targetStudy = medicalStudies.find((item, index) => String(getStudyCode(item, index)) === String(studyCode))

        const footerTrigger = event.target.closest('.CardItemFooter, [data-action="info"]')
        if (footerTrigger && targetStudy) {
            event.stopPropagation()
            showStudyDetailDialog(targetStudy)
            return
        }

        if (!isSelectionModeActive) {
            if (targetStudy) showStudyDetailDialog(targetStudy)
            return
        }

        if (event.target.closest('.CheckBox')) return

        const checkBoxInput = cardElement.querySelector('input[type="checkbox"]')
        checkBoxInput?.click()
    })

    filterButton?.addEventListener('click', event => {
        event.stopPropagation()
        toggleFlyout(filterFlyout, filterButton)
    })

    sortButton?.addEventListener('click', event => {
        event.stopPropagation()
        toggleFlyout(sortFlyout, sortButton)
    })

    filterFlyout?.addEventListener('click', event => {
        event.stopPropagation()

        const categoryButton = event.target.closest('[data-category]')
        if (categoryButton) {
            currentCategory = categoryButton.dataset.category

            filterCategoriesList.querySelectorAll('[data-category]').forEach(button => button.classList.toggle('IsSelected', button === categoryButton))

            closeAllFlyouts()
            applyFiltersAndSorting()
            return
        }

        const promoButton = event.target.closest('[data-promotion-filter]')
        if (promoButton) {
            currentPromotionOnly = !currentPromotionOnly
            promoButton.classList.toggle('IsSelected', currentPromotionOnly)

            closeAllFlyouts()
            applyFiltersAndSorting()
        }
    })

    sortFlyout?.addEventListener('click', event => {
        event.stopPropagation()

        const sortByButton = event.target.closest('[data-sort-by]')
        const sortDirectionButton = event.target.closest('[data-sort-direction]')

        if (sortByButton) {
            currentSortBy = sortByButton.dataset.sortBy
            currentPromotionOnly = currentSortBy === 'Promotion'

            sortFlyout.querySelectorAll('[data-sort-by]').forEach(button => button.classList.toggle('IsSelected', button === sortByButton))
        }

        if (sortDirectionButton) {
            currentSortDirection = sortDirectionButton.dataset.sortDirection

            sortFlyout.querySelectorAll('[data-sort-direction]').forEach(button => button.classList.toggle('IsSelected', button === sortDirectionButton))
        }

        if (sortByButton || sortDirectionButton) {
            closeAllFlyouts()
            applyFiltersAndSorting()
        }
    })

    document.addEventListener('click', closeAllFlyouts)

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeAllFlyouts()
    })

    studyFilterInput?.addEventListener('input', applyFiltersAndSorting)
}

populateDynamicCategories()
bindCatalogEvents()
applyFiltersAndSorting()