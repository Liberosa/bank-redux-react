export const PUTE_QUOTE = 'PUT_QUOTE';

export const putQuote = (quote) => ({
    type: PUTE_QUOTE,
    payload: quote,
});

export const fetchQuote = () => {
    return dispatch => {
        dispatch(putQuote('Pew pew pew'));
        fetch('https://api.gameofthronesquotes.xyz/v1/random')
            .then(response => response.json())
            .then(data => dispatch(putQuote(data.sentence)))
            .catch(() => dispatch(putQuote('Error fetching quote:')));
    }
};