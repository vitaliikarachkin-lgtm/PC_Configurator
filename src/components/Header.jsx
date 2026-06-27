import React, { useEffect } from "react";

function Header({
  users,
  isLoggedIn,
  currentUser,
  onRegister,
  onLogin,
  onLogout,
  openBlock,
  isHeaderClosing,
  onOpenConfigurator,
  onOpenLogin,
  onOpenRegister,
  onCloseConfigurator,
}) {
  useEffect(() => {
    if (openBlock) {
      console.log("openBlock:", openBlock);
    }
  }, [openBlock]);

  const handleHomeClick = (e) => {
    e.preventDefault();
    if (openBlock) {
      onCloseConfigurator();
    }
  };

  // Класс для шапки
  let headerClass = "site-header";
  if (openBlock && !isHeaderClosing) {
    headerClass += " header-animation";
  } else if (isHeaderClosing) {
    headerClass += " header-animation-reverse";
  }

  // Классы для элементов шапки
  let cursorClass = "cursor";
  let linkClass = "";
  let loginClass = "";
  let regClass = "";

  if (openBlock && !isHeaderClosing) {
    // Открытие – обычные анимации
    cursorClass += " typewriter-animationOff";
    linkClass = "href-animation";
    loginClass = "login-animation";
    regClass = "reg-animation";
  } else if (openBlock && isHeaderClosing) {
    // Закрытие – обратные анимации
    cursorClass += " typewriter-animation-reverse";
    linkClass = "href-animation-reverse";
    loginClass = "login-animation-reverse";
    regClass = "reg-animation-reverse";
  } else {
    // Исходное состояние
    cursorClass += " typewriter-animation";
  }

  return (
    <header className={headerClass}>
      <div className="header-logo">
        <span className="logo-icon">⚙️</span>
        <span className="logo-text">
          <span className={cursorClass}>
            PC Configurator
          </span>
        </span>
      </div>

      <nav className="header-nav">
        <a
          href="#"
          className={`nav-link ${!openBlock ? "active" : ""} ${linkClass}`}
          onClick={handleHomeClick}
        >
          Главная
        </a>
        <a
          href="#"
          className={`nav-link ${openBlock ? "active" : ""} ${linkClass}`}
          onClick={(e) => {
            e.preventDefault();
            if (onOpenConfigurator) onOpenConfigurator();
          }}
        >
          Конфигуратор
        </a>
      </nav>

      <div className="header-actions">
        {isLoggedIn ? (
          <>
            <span className={`user-greeting ${loginClass}`}>
              👤 {currentUser}
            </span>
            <button
              className={`btn btn-secondary ${regClass}`}
              onClick={onLogout}
            >
              Выйти
            </button>
          </>
        ) : (
          <>
            <button
              className={`btn btn-primary ${loginClass}`}
              onClick={onOpenLogin}
            >
              Войти
            </button>
            <button
              className={`btn btn-secondary ${regClass}`}
              onClick={onOpenRegister}
            >
              Регистрация
            </button>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;