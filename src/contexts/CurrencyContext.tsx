import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

type Currency = 'HUF' | 'USD' | 'EUR';

interface CurrencyContextType {
  currentCurrency: Currency;
  supportedCurrencies: Currency[];
  changeCurrency: (newCurrency: string) => void;
  format: (valueHuf: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

// Exchange rates as of December 16, 2025
const EXCHANGE_RATES: Record<Currency, number> = {
  HUF: 1,
  USD: 360,   // 1 USD = 360 HUF
  EUR: 400,   // 1 EUR = 400 HUF
};

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  HUF: 'Ft',
  USD: '$',
  EUR: '€',
};

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [currentCurrency, setCurrentCurrency] = useState<Currency>('HUF');
  const supportedCurrencies: Currency[] = ['HUF', 'USD', 'EUR'];

  const changeCurrency = (newCurrency: string) => {
    if (!supportedCurrencies.includes(newCurrency as Currency)) {
      throw new Error(`Currency ${newCurrency} is not supported!`);
    }
    setCurrentCurrency(newCurrency as Currency);
  };

  const format = (valueHuf: number): string => {
    const rate = EXCHANGE_RATES[currentCurrency];
    const convertedValue = valueHuf / rate;
    const symbol = CURRENCY_SYMBOLS[currentCurrency];

    if (currentCurrency === 'HUF') {
      return `${Math.round(convertedValue)} ${symbol}`;
    } else if (currentCurrency === 'USD') {
      return `${symbol}${convertedValue.toFixed(2)}`;
    } else {
      return `${convertedValue.toFixed(2)} ${symbol}`;
    }
  };

  return (
    <CurrencyContext.Provider
      value={{ currentCurrency, supportedCurrencies, changeCurrency, format }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
