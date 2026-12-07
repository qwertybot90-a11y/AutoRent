
import { useState } from 'react'

function BookingForm({ cars }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [car, setCar] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [message, setMessage] = useState('')

  const today = new Date().toLocaleDateString('en-CA')

  function handleSubmit(e) {
    e.preventDefault()

    if (
      !name.trim() ||
      !phone.trim() ||
      !car ||
      !startDate ||
      !endDate
    ) {
      setMessage('Заполните все поля!')
      return
    }

    if (!/^\+?[0-9\s()-]{10,18}$/.test(phone)) {
      setMessage('Введите корректный номер телефона!')
      return
    }

    if (startDate < today) {
      setMessage('Дата начала аренды не может быть в прошлом!')
      return
    }

    if (endDate < startDate) {
      setMessage('Дата окончания не может быть раньше начала аренды!')
      return
    }

    setMessage(`Спасибо, ${name}! Заявка на ${car} принята.`)

    setName('')
    setPhone('')
    setCar('')
    setStartDate('')
    setEndDate('')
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

        <label>Дата начала аренды</label>
        <input
          type="date"
          min={today}
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />

        <label>Дата окончания аренды</label>
        <input
          type="date"
          min={startDate || today}
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />

        <button type="submit">Подтвердить бронирование</button>

        {message && (
          <p className="booking-message">{message}</p>
        )}
      </form>
    </section>
  )
}

export default BookingForm
