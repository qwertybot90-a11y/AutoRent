import { useState } from 'react'
import './App.css'
import CarCard from './components/CarCard'
import BookingForm from './components/BookingForm'

function App() {
  const [favorites, setFavorites] = useState([])

function toggleFavorite(carName) {
  setFavorites((prev) =>
    prev.includes(carName)
      ? prev.filter((name) => name !== carName)
      : [...prev, carName]
  )
}
  const cars = [
    {
      name: 'BMW 5 Series',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
      price: '25 000',
      type: 'Бизнес-класс',
      transmission: 'Автомат',
    },
    {
      name: 'Mercedes-Benz E-Class',
      image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800',
      price: '30 000',
      type: 'Премиум',
      transmission: 'Автомат',
    },
    {
      name: 'Toyota Camry',
      image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800',
      price: '20 000',
      type: 'Комфорт',
      transmission: 'Автомат',
    },
  ]
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Все')
  const [showFavorites, setShowFavorites] = useState(false)

 const filteredCars = cars.filter((car) => {
  const matchesSearch = car.name
    .toLowerCase()
    .includes(search.toLowerCase())

  const matchesCategory =
    category === 'Все' || car.type === category

  const matchesFavorites =
    !showFavorites || favorites.includes(car.name)

  return matchesSearch && matchesCategory && matchesFavorites
})
  return (
    <div className="app">
      <header className="header">
        <div className="logo">AUTO<span>RENT</span></div>

        <nav>
          <a href="/">Главная</a>
          <a href="#cars">Автомобили</a>
          <a href="#about">О нас</a>
        </nav>

        <div className="header-actions">
  <a href="#cars" className="favorites-link">
    ❤️ Избранное ({favorites.length})
  </a>

  <a href="#cars" className="header-button">
    Забронировать
  </a>
</div>
      </header>

      <main className="hero">
        <div className="hero-content">
          <p className="subtitle">ПРЕМИАЛЬНАЯ АРЕНДА АВТОМОБИЛЕЙ</p>

          <h1>
            ТВОЯ ДОРОГА.
            <br />
            ТВОИ ПРАВИЛА.
          </h1>

          <p className="description">
            Выбирай автомобиль своей мечты и отправляйся
            навстречу новым впечатлениям.
          </p>

          <a href="#cars" className="main-button">
            Выбрать автомобиль →
          </a>
        </div>
      </main>

      <section className="cars" id="cars">
        <p className="subtitle">НАШ АВТОПАРК</p>
        <h2>Популярные автомобили</h2><div className="car-filters">
  <input
    type="text"
    placeholder="Поиск автомобиля..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
  >
    <option value="Все">Все автомобили</option>
    <option value="Бизнес-класс">Бизнес-класс</option>
    <option value="Премиум">Премиум</option>
    <option value="Комфорт">Комфорт</option>
  </select>
  <button
  className="favorites-filter"
  onClick={() => setShowFavorites(!showFavorites)}
>
  {showFavorites ? 'Показать все автомобили' : 'Только избранное'}
</button>
</div>

        <div className="cars-grid">
      {filteredCars.map((car) => (
  <CarCard
    key={car.name}
    {...car}
    isFavorite={favorites.includes(car.name)}
    onToggleFavorite={toggleFavorite}
  />
))}

          
        </div>
      </section>
      <BookingForm cars={cars} />
      <footer id="about">
        AUTO<span>RENT</span> © 2026. Все права защищены.
      </footer>
    </div>
  )
}

export default App
