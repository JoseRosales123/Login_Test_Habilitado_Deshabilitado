export function deshabilitar (a , b)
{
    if (a === '' || b === '') {
        return true;
    }
    return false;
}

export function habilitar (a , b)
{
    if (a !== '' && b !== '') {
        return true;
    }
    return false;
}