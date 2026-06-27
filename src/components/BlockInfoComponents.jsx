import React from "react";

function BlockInfoC({ openBlock, isClosing, selectedComponents, onRemoveRam }) {
  let blockClass = "";
  if (openBlock && !isClosing) {
    blockClass = "BlockInfoC";
  } else if (isClosing) {
    blockClass = "BlockInfoC-hide";
  }

  const { CPU, GPU, MB, RAM, PSU, SSD } = selectedComponents;

  const totalPrice = () => {
    let sum = 0;
    if (CPU) sum += CPU.avgPrice;
    if (GPU) sum += GPU.avgPrice;
    if (MB) sum += MB.avgPrice;
    if (PSU) sum += PSU.avgPrice;
    if (SSD) sum += SSD.avgPrice;
    if (RAM && RAM.length) {
      RAM.forEach(ram => sum += ram.avgPrice);
    }
    return sum;
  };

  const renderComponent = (component, category) => {
    if (!component) return <div className="empty-placeholder">Не выбран</div>;
    return (
      <div className="selected-component">
        <div className="selected-component-header">
          <strong>{component.model}</strong>
          <span className="price-badge">{component.avgPrice} ₽</span>
        </div>
      </div>
    );
  };

  return (
    <div className={blockClass}>
      <h3 className="info-title">Выбранные комплектующие</h3>
      <div className="selected-category">
        <h4>Процессор (CPU)</h4>
        {renderComponent(CPU, "CPU")}
      </div>
      <div className="selected-category">
        <h4>Видеокарта (GPU)</h4>
        {renderComponent(GPU, "GPU")}
      </div>
      <div className="selected-category">
        <h4>Материнская плата (MB)</h4>
        {renderComponent(MB, "MB")}
      </div>
      <div className="selected-category">
        <h4>Оперативная память (ОЗУ)</h4>
        {RAM && RAM.length > 0 ? (
          <div className="ram-list">
            {RAM.map((ram, idx) => (
              <div key={idx} className="selected-component">
                <div className="selected-component-header">
                  <strong>{ram.model}</strong>
                  <span className="price-badge">{ram.avgPrice} ₽</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-placeholder">Не выбрана</div>
        )}
      </div>
      <div className="selected-category">
        <h4>Блок питания (PSU)</h4>
        {renderComponent(PSU, "PSU")}
      </div>
      <div className="selected-category">
        <h4>SSD накопитель</h4>
        {renderComponent(SSD, "SSD")}
      </div>
      <div className="total-price">
        Общая стоимость: ~{totalPrice()} ₽
      </div>
    </div>
  );
}

export default BlockInfoC;