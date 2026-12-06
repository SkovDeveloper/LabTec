import { renderAllIcons } from '/Utils/interfaceLoader.util.js'

const resolveElement = target =>
    typeof target === 'string' ? document.querySelector(target) : target

export const triggerSlideAnimation = (container, direction) => {
    if (!container) return

    container.classList.remove('SlideFromRight', 'SlideFromLeft')

    if (!direction) return

    void container.offsetWidth

    container.classList.add(direction === 'RTL' ? 'SlideFromRight' : 'SlideFromLeft')
}

export const createScrollPaginator = ({
    container,
    previousButton,
    nextButton,
    itemSelector = ':scope > :not(.GhostItem)',
    itemsPerStep = 2
}) => {
    const containerEl = resolveElement(container)
    const prevBtnEl = resolveElement(previousButton)
    const nextBtnEl = resolveElement(nextButton)

    if (!containerEl) return null

    const getStepDistance = () => {
        const items = Array.from(containerEl.querySelectorAll(itemSelector))
        if (items.length === 0) return containerEl.clientWidth

        const firstItem = items[ 0 ]
        const computedStyles = window.getComputedStyle(containerEl)
        const gap = parseFloat(computedStyles.columnGap || computedStyles.gap || '0') || 0
        const itemWidth = firstItem.getBoundingClientRect().width

        return (itemWidth + gap) * itemsPerStep
    }

    const updateButtons = () => {
        const maxScrollLeft = containerEl.scrollWidth - containerEl.clientWidth
        const currentScroll = Math.round(containerEl.scrollLeft)
        const tolerance = 4

        if (prevBtnEl) {
            prevBtnEl.disabled = currentScroll <= tolerance
        }

        if (nextBtnEl) {
            nextBtnEl.disabled = currentScroll >= (maxScrollLeft - tolerance) || maxScrollLeft <= 0
        }
    }

    const scrollByStep = direction => {
        const stepDistance = getStepDistance()
        const delta = direction === 'Next' ? stepDistance : -stepDistance

        containerEl.scrollBy({ left: delta, behavior: 'smooth' })
    }

    if (prevBtnEl) {
        prevBtnEl.addEventListener('click', () => scrollByStep('Prev'))
    }

    if (nextBtnEl) {
        nextBtnEl.addEventListener('click', () => scrollByStep('Next'))
    }

    containerEl.addEventListener('scroll', updateButtons, { passive: true })
    window.addEventListener('resize', updateButtons)

    requestAnimationFrame(updateButtons)

    return {
        updateButtons,
        scrollNext: () => scrollByStep('Next'),
        scrollPrevious: () => scrollByStep('Prev'),
        scrollToStart: () => containerEl.scrollTo({ left: 0, behavior: 'smooth' })
    }
}

export const createPaginator = ({
    container,
    previousButton,
    nextButton,
    emptyElement = null,
    items = [],
    itemsPerPage = 8,
    createItem,
    trailingItems = [],
    onPageChange = null
}) => {
    const containerEl = resolveElement(container)
    const prevBtnEl = resolveElement(previousButton)
    const nextBtnEl = resolveElement(nextButton)
    const emptyEl = resolveElement(emptyElement)

    let currentItems = [ ...items ]
    let currentPage = 1

    const getTotalPages = () => Math.ceil(currentItems.length / itemsPerPage)

    const updateButtons = totalPages => {
        if (prevBtnEl) prevBtnEl.disabled = currentPage <= 1
        if (nextBtnEl) nextBtnEl.disabled = currentPage >= totalPages || totalPages === 0
    }

    const render = (direction = null) => {
        if (!containerEl) return

        const totalItems = currentItems.length
        const totalPages = getTotalPages()

        currentPage = Math.min(Math.max(currentPage, 1), Math.max(totalPages, 1))

        const startIndex = (currentPage - 1) * itemsPerPage
        const visibleItems = currentItems.slice(startIndex, startIndex + itemsPerPage)

        containerEl.replaceChildren()

        const fragment = document.createDocumentFragment()

        visibleItems.forEach((item, index) => {
            const node = typeof createItem === 'function'
                ? createItem(item, startIndex + index)
                : item

            if (node) fragment.append(node)
        })

        trailingItems.forEach(trailingNode => {
            if (trailingNode) fragment.append(trailingNode.cloneNode(true))
        })

        containerEl.append(fragment)

        if (emptyEl) {
            emptyEl.hidden = totalItems !== 0
        }

        containerEl.hidden = totalItems === 0

        triggerSlideAnimation(containerEl, direction)
        updateButtons(totalPages)
        renderAllIcons()

        if (typeof onPageChange === 'function') {
            onPageChange({
                currentPage,
                totalPages,
                totalItems,
                visibleItems
            })
        }
    }

    if (prevBtnEl) {
        prevBtnEl.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--
                render('LTR')
            }
        })
    }

    if (nextBtnEl) {
        nextBtnEl.addEventListener('click', () => {
            const totalPages = getTotalPages()
            if (currentPage < totalPages) {
                currentPage++
                render('RTL')
            }
        })
    }

    return {
        render,
        setItems: (newItems, resetPage = true) => {
            currentItems = [ ...newItems ]
            if (resetPage) currentPage = 1
            render()
        },
        goToPage: pageNumber => {
            const targetPage = Number(pageNumber)
            if (targetPage === currentPage) return
            const direction = targetPage > currentPage ? 'RTL' : 'LTR'
            currentPage = targetPage
            render(direction)
        },
        getCurrentPage: () => currentPage,
        getTotalPages
    }
}