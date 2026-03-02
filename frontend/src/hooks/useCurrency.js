import { useAuth } from '../context/AuthContext';

export const useCurrency = () => {
    const { user } = useAuth();

    const getCurrencySymbol = (currencyCode) => {
        const symbols = {
            USD: '$',
            RUB: '\u20BD',
            KZT: '\u20B8',
            EUR: '\u20AC',
        };
        return symbols[currencyCode] || '$';
    };

    const formatAmount = (amount, currencyCode = null) => {
        const currency = currencyCode || user?.currency || 'USD';
        const symbol = getCurrencySymbol(currency);
        return `${symbol}${amount.toFixed(2)}`;
    };

    const getUserCurrency = () => {
        return user?.currency || 'USD';
    };

    const getUserCurrencySymbol = () => {
        return getCurrencySymbol(user?.currency || 'USD');
    };

    return {
        getCurrencySymbol,
        formatAmount,
        getUserCurrency,
        getUserCurrencySymbol,
    };
};
