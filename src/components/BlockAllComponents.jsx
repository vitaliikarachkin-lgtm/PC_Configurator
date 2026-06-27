import React from "react";

function BlockAllC({ openBlock, isClosing, onSelectComponent }) {
  const components = [
    { name: "CPU", icon: "/icons/cpu.svg", alt: "Процессор" },
    { name: "GPU", icon: "/icons/gpu.svg", alt: "Видеокарта" },
    { name: "MB", icon: "/icons/mb.svg", alt: "Материнская плата" },
    { name: "ОЗУ", icon: "/icons/ram.svg", alt: "Оперативная память" },
    { name: "PSU", icon: "/icons/psu.svg", alt: "Блок питания" },
    { name: "SSD", icon: "/icons/ssd.svg", alt: "SSD накопитель" },
  ];

  const handleClick = (componentName) => {
    if (onSelectComponent) {
      onSelectComponent(componentName);
    }
  };

  let blockClass = "";
  if (openBlock && !isClosing) {
    blockClass = "BlockAllC";
  } else if (isClosing) {
    blockClass = "BlockAllC-hide BlockAllC";
  }

  return (
    <div className={blockClass}>
      <h3 className="panel-title">Комплектующие</h3>
      <div className="components-grid">
        {components.map((comp, idx) => (
          <button key={idx} className="component-btn" onClick={() => handleClick(comp.name)}>
            <div className="component-icon-wrapper">
              <img
                src={comp.icon}
                alt={comp.alt}
                className="component-icon"
                onError={(e) => { e.target.style.display = 'none' }}
              />
              <div className="icon-placeholder"></div>
            </div>
            <span className="component-name">{comp.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default BlockAllC;