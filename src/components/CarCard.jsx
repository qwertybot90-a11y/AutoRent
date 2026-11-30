
function CarCard({ name, image, price, type, transmission, isFavorite, onToggleFavorite }) {
  return (
    <div className="car-card">
      <img src={image} alt={name} />

      <div className="car-info">
        <div className="car-title-row">
          <h3>{name}</h3>

          <button
            className="favorite-button"
            onClick={() => onToggleFavorite(name)}
            aria-label="Добавить в избранное"
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        </div>

        <p>{type}</p>
        <p>Коробка передач: {transmission}</p>

        <div className="car-bottom">
          <strong>{price} ₸ / день</strong>
          <a href="#booking">Забронировать</a>
        </div>
      </div>
    </div>
  )
}

export default CarCard
