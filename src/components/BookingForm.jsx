
import { useState } from 'react'

function BookingForm({ cars }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [car, setCar] = useState('')
  const [date, setDate] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!name.trim() || !phone.trim() || !car || !date) {
      setMessage('Заполните все поля!')
      return
    }

    if (!/^\+?[0-9\s()-]{10,18}$/.test(phone)) {
      setMessage('Введите корректный номер телефона!')
      return
    }

    if (date < new Date().toISOString().split('T')[0]) {
      setMessage('Дата аренды не может быть в прошлом!')
      return
    }

    setMessage(`Спасибо, ${name}! Заявка на ${car} принята.`)

    setName('')
    setPhone('')
    setCar('')
    setDate('')
  }

  return (
    <section className="booking" id="booking">
      <p className="subtitle">БРОНИРОВАНИЕ</p>
      <h2>Забронируй автомобиль</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Ваше имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="tel"
          placeholder="Номер телефона"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <select value={car} onChange={(e) => setCar(e.target.value)}>
          <option value="">Выберите автомобиль</option>
          {cars.map((item) => (
            <option key={item.name} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={date}
          min={new Date().toISOString().split('T')[0]}
          onChange={(e) => setDate(e.target.value)}
        />

        <button type="submit">Подтвердить бронирование</button>

        {message && <p className="booking-message">{message}</p>}
      </form>
    </section>
  )
}

export default BookingForm
