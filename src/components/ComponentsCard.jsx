import React from "react";

function ComponentsCard({ component, onSelect, selectedCategory, isCompatible }) {
  const {
    model,
    specs = [],
    avgPrice,
  } = component;

  const handleSelect = () => {
    if (onSelect && selectedCategory) {
      onSelect(component, selectedCategory);
    } else {
      console.warn("Не удалось выбрать компонент: отсутствует категория или обработчик");
    }
  };

  const compatibilityIcon = isCompatible ? "✅ " : "⚠️ ";

  return (
    <div className={`components-card ${!isCompatible ? "incompatible" : ""}`}>
      <div className="card-header">
        <h3 className="card-model">{compatibilityIcon}{model}</h3>
      </div>
      <div className="card-specs">
        <h4>Основные характеристики</h4>
        <ul>
          {specs.map((spec, idx) => (
            <li key={idx}>{spec}</li>
          ))}
        </ul>
      </div>
      <div className="card-price">
        <span className="price-label">Средняя цена:</span>
        <span className="price-value">{avgPrice} ₽</span>
      </div>
      <button className="card-btn" onClick={handleSelect}>
        {isCompatible ? "Выбрать" : "Выбрать (несовместимо)"}
      </button>
    </div>
  );
}

export default ComponentsCard;