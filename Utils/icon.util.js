import fluentIcons from './fluentIconsRegular.data.json' with { type: 'json' }

export const findIcon = (name) => fluentIcons[ name ]

export const prepareVectorTemplate = ({ size, data }) =>
{
    return `<svg class="${ size }IconRegular" role="img" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path d="${ data }"></path>
        </svg>`
}

function injectIconInElement(id, name, size = 'Default')
{
    const container = document.getElementById(id)
    const data = fluentIcons[ name ]

    if (container && !data)
    {
        container.innerHTML = prepareVectorTemplate({ size, data })
    }
}

export function initializeIcons()
{
    document.querySelectorAll('[data-icon]').forEach(container =>
    {
        const iconName = container.dataset.icon
        const iconSize = container.dataset.iconSize || 'Default'
        injectIconInElement(container.id, iconName, iconSize)
    })
}