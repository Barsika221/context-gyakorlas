import './App.css'
import { CurrencyProvider } from './contexts/CurrencyContext'
import { Header } from './components/Header'
import { ProductList } from './components/ProductList'

function App() {
  return (
    <CurrencyProvider>
      <div className="app">
        <Header />
        <ProductList />
      </div>
    </CurrencyProvider>
  )
}

export default App
