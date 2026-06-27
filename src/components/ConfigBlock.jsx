import React from "react";

function ConfigBlock({ name, img, direction, isHiding, isShowing, onOpen }) {
  let animationClass = "";
  if (isHiding) animationClass = direction === "left" ? "fade-out-left" : "fade-out-right";
  else if (isShowing) animationClass = direction === "left" ? "fade-in-left" : "fade-in-right";

  return (
    <div className={`config-card ${animationClass}`}>
      <div className="config-info">
        <img src={img} alt="error" className="config-image" />
        <p className="config-description">Конфигурация вашего компьютера для...</p>
      </div>
      <div className="config-actions">
        <button className="btn btn-primary" onClick={onOpen}>{name}</button>
      </div>
    </div>
  );
}
export default ConfigBlock;