import {putQuote} from "../quote/quoteSlice.ts";
import type {AppDispatch} from "../../app/store.ts";
export const fetchQuote = () => {
    return (dispatch:AppDispatch) => {
        dispatch(putQuote('Pending quote...'));
        fetch('https://api.gameofthronesquotes.xyz/v1/random')
            .then(response => response.json())
            .then(data => dispatch(putQuote(data.sentence)))
            .catch(() => dispatch(putQuote('Error fetching quote:')));
    }
};