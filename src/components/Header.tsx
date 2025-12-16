import { useCurrency } from '../contexts/CurrencyContext';

export const Header = () => {
  const { currentCurrency, supportedCurrencies, changeCurrency } = useCurrency();

  const handleCurrencyChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    try {
      changeCurrency(event.target.value);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <header className="header">
      <h1>TechShop - Electronics Store</h1>
      <div className="currency-selector">
        <label htmlFor="currency">Currency: </label>
        <select
          id="currency"
          value={currentCurrency}
          onChange={handleCurrencyChange}
        >
          {supportedCurrencies.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
};
