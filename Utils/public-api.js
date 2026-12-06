export const createElement = (tag, properties = {}, children = []) =>
{
    const element = document.createElement(tag)

    if (properties.className)
    {
        element.className = properties.className
    }

    if (properties.textContent !== undefined)
    {
        element.textContent = properties.textContent
    }

    if (properties.innerHTML !== undefined)
    {
        element.innerHTML = properties.innerHTML
    }

    if (properties.dataset)
    {
        Object.entries(properties.dataset).forEach(([ key, value ]) =>
        {
            element.dataset[ key ] = value
        })
    }

    if (properties.attributes)
    {
        Object.entries(properties.attributes).forEach(([ key, value ]) =>
        {
            if (value !== null && value !== undefined)
                element.setAttribute(key, value)
        })
    }

    children.forEach(child =>
    {
        if (child === null || child === undefined || child === false)
            return

        if (typeof child === 'string' || typeof child === 'number')
        {
            element.appendChild(document.createTextNode(String(child)))
            return
        }

        element.appendChild(child)
    })

    return element
}

export const createFormField = ({ inputId, labelText, inputType, isTextarea = false }) =>
{
    const fieldControl = isTextarea
        ? createElement('textarea', {
            attributes: {
                id: inputId,
                rows: '6',
                required: ''
            }
        })
        : createElement('input', {
            attributes: {
                id: inputId,
                type: inputType,
                required: ''
            }
        })

    return createElement('label', {
        className: 'PrimaryCaptionText SecondaryTextFillColor Layout_OrientationVertical Layout_Spacing120',
        attributes: { for: inputId }
    }, [
        labelText,
        fieldControl
    ])
}

export const createLabelValueRow =
    ({
        labelText, valueText,
        className = 'Layout_OrientationHorizontal Layout_JustifySpaceBetween',
        labelClassName = 'PrimaryCaptionText SecondaryTextFillColor',
        valueClassName = 'PrimaryCaptionText SemiboldTextWeight'
    }) =>
    {
        return createElement('div', {
            className
        }, [
            createElement('p', {
                className: labelClassName,
                textContent: labelText
            }),
            createElement('p', {
                className: valueClassName,
                textContent: valueText
            })
        ])
    }

export const renderCollection = ({ containerId, items, createItem, trailingItems = [] }) =>
{
    const container = document.getElementById(containerId)
    if (!container) return

    const fragment = document.createDocumentFragment()

    items.forEach((item, index) =>
    {
        const element = createItem(item, index)

        if (element)
        {
            fragment.appendChild(element)
        }
    })

    trailingItems.forEach(item =>
    {
        if (item)
        {
            fragment.appendChild(item)
        }
    })

    container.replaceChildren(fragment)
}