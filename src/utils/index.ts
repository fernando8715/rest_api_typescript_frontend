
export const formatCurrency = (amount: number) => {

    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP'
    }).format(amount)
}

export const toBoolean = (str: string) => {
    return str.toLowerCase() === 'true'
}