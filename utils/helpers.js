export function toNumber(text) {
    return Number(text.replace(/[^0-9.]/g, ''));
}