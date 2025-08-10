export const PUTE_QUOTE = 'PUT_QUOTE';

export const putQuote = (quote) => ({
    type: PUTE_QUOTE,
    payload: quote,
});