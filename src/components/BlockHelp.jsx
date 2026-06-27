import React from "react";

function BlockHelp({ openBlock, isClosing, selectedComponent, selectedComponents, onClearComponents, onSwitchMode }) {
  let blockClass = "";
  if (openBlock && !isClosing) {
    blockClass = "BlockHelp";
  } else if (isClosing) {
    blockClass = "BlockHelp-hide";
  }

  const getHelpTextJSX = () => {
    if (!selectedComponent) {
      return "Выберите категорию комплектующих, чтобы увидеть подсказки по совместимости.";
    }

    const { CPU, GPU, MB, RAM, PSU, SSD } = selectedComponents;

    switch (selectedComponent) {
      case "CPU":
        if (MB) {
          const isSocketMatch = CPU?.socket === MB.socket;
          const isChipsetCompatible = CPU?.chipset?.includes(MB.chipset);
          if (!isSocketMatch) {
            return (
              <>
                ⚠️ Несовместимость: выбранный процессор (<span className="highlight">{CPU?.model}</span>) имеет сокет <span className="highlight">{CPU?.socket}</span>,
                а материнская плата (<span className="highlight">{MB.model}</span>) — сокет <span className="highlight">{MB.socket}</span>.
                Выберите процессор с сокетом <span className="highlight">{MB.socket}</span> или замените материнскую плату.
              </>
            );
          }
          if (!isChipsetCompatible) {
            return (
              <>
                ⚠️ Чипсеты могут быть несовместимы: процессор (<span className="highlight">{CPU?.model}</span>) поддерживает чипсеты <span className="highlight">{CPU?.chipset}</span>,
                а материнская плата использует <span className="highlight">{MB.chipset}</span>. Проверьте совместимость по спецификациям.
              </>
            );
          }
          return (
            <>
              ✅ Совместимо: процессор (<span className="highlight">{CPU?.model}</span>) и материнская плата (<span className="highlight">{MB.model}</span>)
              имеют одинаковый сокет <span className="highlight">{MB.socket}</span>. Чипсет <span className="highlight">{MB.chipset}</span> поддерживается.
              Обратите внимание на TDP процессора (<span className="highlight">{CPU?.tdp} Вт</span>) — убедитесь, что система охлаждения справится.
            </>
          );
        }
        return "При выборе процессора сначала определите сокет (LGA1700, AM5, LGA1851) и совместимый чипсет. Затем подберите материнскую плату. Учитывайте TDP для выбора охлаждения.";

      case "GPU":
        if (PSU) {
          let requiredWatts = (CPU?.tdp || 125) + (GPU?.powerConsumption || 250) + 50;
          if (GPU?.powerConsumption) requiredWatts = (CPU?.tdp || 125) + GPU.powerConsumption + 50;
          const isPowerEnough = PSU.wattage >= requiredWatts;
          if (!isPowerEnough) {
            return (
              <>
                ⚠️ Недостаточная мощность блока питания: видеокарта (<span className="highlight">{GPU?.model}</span>) потребляет ~<span className="highlight">{GPU?.powerConsumption} Вт</span>,
                процессор (<span className="highlight">{CPU?.model || "выбранный"}</span>) — ~<span className="highlight">{CPU?.tdp || 125} Вт</span>.
                Рекомендуемый блок питания — от <span className="highlight">{requiredWatts} Вт</span>, а у вас <span className="highlight">{PSU.wattage} Вт</span>.
                Замените БП на более мощный.
              </>
            );
          }
          return (
            <>
              ✅ Блок питания (<span className="highlight">{PSU.model}</span>, <span className="highlight">{PSU.wattage} Вт</span>) скорее всего справится:
              видеокарта потребляет ~<span className="highlight">{GPU?.powerConsumption} Вт</span>, процессор ~<span className="highlight">{CPU?.tdp || 125} Вт</span>,
              запас ~<span className="highlight">{PSU.wattage - (GPU?.powerConsumption + (CPU?.tdp || 125))} Вт</span>.
              Рекомендуется запас 50–100 Вт.
            </>
          );
        }
        return "Учитывайте мощность блока питания (PSU). Для современных видеокарт требуется от 550 Вт. Также проверьте наличие необходимых разъёмов PCIe (6+2 pin).";

      case "ОЗУ":
        if (MB) {
          const maxKits = MB.ramSlots / 2;
          const usedKits = RAM?.length || 0;
          const freeKits = maxKits - usedKits;
          const isDDRMatch = RAM?.[0]?.ddr === MB.ddr;
          if (!isDDRMatch && RAM?.length) {
            return (
              <>
                ⚠️ Несовместимый тип памяти: материнская плата (<span className="highlight">{MB.model}</span>) поддерживает <span className="highlight">{MB.ddr}</span>,
                а выбранный модуль ОЗУ (<span className="highlight">{RAM[0].model}</span>) имеет тип <span className="highlight">{RAM[0].ddr}</span>.
                Выберите память типа <span className="highlight">{MB.ddr}</span>.
              </>
            );
          }
          if (usedKits === 0) {
            return (
              <>
                Материнская плата (<span className="highlight">{MB.model}</span>) поддерживает память типа <span className="highlight">{MB.ddr}</span>.
                Всего слотов: <span className="highlight">{MB.ramSlots}</span>, что позволяет установить до <span className="highlight">{maxKits}</span> набор(ов) по 2 планки.
                Рекомендуемая частота: <span className="highlight">{MB.specs?.find(s => s.includes("МГц")) || "до 6000 МГц"}</span>.
                Для двухканального режима устанавливайте один набор (2 планки).
              </>
            );
          }
          if (usedKits === 1) {
            return (
              <>
                Установлен один набор ОЗУ (<span className="highlight">{RAM[0].model}</span>, <span className="highlight">{RAM[0].ddr}</span>) — 2 планки.
                Свободно слотов: <span className="highlight">{freeKits * 2}</span>.
                Для четырёхканального режима (если поддерживается) можно добавить ещё один такой же набор.
              </>
            );
          }
          return (
            <>
              ✅ Выбрано <span className="highlight">{usedKits}</span> набор(а/ов) ОЗУ типа <span className="highlight">{RAM[0].ddr}</span>, совместимых с материнской платой (<span className="highlight">{MB.model}</span>).
              Убедитесь, что частота (<span className="highlight">{RAM[0].speed} МГц</span>) поддерживается.
              Свободно слотов: <span className="highlight">{freeKits * 2}</span>.
            </>
          );
        }
        return "Оперативная память обычно устанавливается наборами по 2 планки (двухканальный режим). Выбирайте совместимый тип (DDR4/DDR5) и учитывайте количество слотов материнской платы.";

      case "MB":
        if (CPU) {
          const isSocketMatch = MB?.socket === CPU.socket;
          const isChipsetCompatible = CPU.chipset?.includes(MB?.chipset);
          const isRAMCompatible = !RAM?.length || RAM[0]?.ddr === MB?.ddr;
          let issues = [];
          if (!isSocketMatch) issues.push(`сокет (MB: ${MB?.socket}, CPU: ${CPU.socket})`);
          if (!isChipsetCompatible) issues.push(`чипсет (MB: ${MB?.chipset}, CPU поддерживает ${CPU.chipset})`);
          if (!isRAMCompatible && RAM?.length) issues.push(`тип ОЗУ (MB: ${MB?.ddr}, RAM: ${RAM[0]?.ddr})`);
          if (issues.length) {
            return (
              <>
                ⚠️ Потенциальные проблемы совместимости: <span className="highlight">{issues.join(", ")}</span>. Проверьте спецификации.
              </>
            );
          }
          return (
            <>
              ✅ Материнская плата (<span className="highlight">{MB?.model}</span>) совместима с процессором (<span className="highlight">{CPU.model}</span>):
              сокет <span className="highlight">{MB?.socket}</span>, чипсет <span className="highlight">{MB?.chipset}</span> поддерживается.
              Тип ОЗУ (<span className="highlight">{MB?.ddr}</span>) {RAM?.length ? `соответствует выбранной памяти (${RAM[0]?.ddr})` : "не выбран, но плата готова"}.
            </>
          );
        }
        return "Сначала выберите процессор — от него зависят сокет и чипсет материнской платы. Также учтите тип ОЗУ (DDR4/DDR5) и количество слотов для памяти. Убедитесь, что форм-фактор (ATX, mATX) подходит для корпуса.";

      case "PSU":
        if (CPU && GPU) {
          const cpuTDP = CPU.tdp || 125;
          const gpuPower = GPU.powerConsumption || 250;
          const total = cpuTDP + gpuPower;
          const recommended = Math.max(500, total + 100);
          if (PSU?.wattage) {
            if (PSU.wattage < total + 50) {
              return (
                <>
                  ⚠️ Блок питания (<span className="highlight">{PSU.wattage} Вт</span>) может не обеспечить достаточную мощность:
                  процессор (<span className="highlight">{cpuTDP} Вт</span>) + видеокарта (<span className="highlight">{gpuPower} Вт</span>) = <span className="highlight">{total} Вт</span>.
                  Рекомендуется БП от <span className="highlight">{recommended} Вт</span>.
                </>
              );
            }
            return (
              <>
                ✅ Блок питания (<span className="highlight">{PSU.wattage} Вт</span>) подходит для вашей сборки:
                процессор (<span className="highlight">{cpuTDP} Вт</span>) + видеокарта (<span className="highlight">{gpuPower} Вт</span>) = <span className="highlight">{total} Вт</span>.
                Запас составляет <span className="highlight">{PSU.wattage - total} Вт</span>, что достаточно.
              </>
            );
          }
          return (
            <>
              Рекомендуемая мощность блока питания для ваших CPU+GPU: от <span className="highlight">{recommended} Вт</span>.
              Учитывайте сертификат (80+ Bronze/Gold) и модульность.
            </>
          );
        } else if (GPU || CPU) {
          const power = GPU?.powerConsumption || CPU?.tdp || 200;
          const recommended = power + 150;
          return (
            <>
              Для выбранного {GPU ? "видеокарты" : "процессора"} рекомендуемая мощность блока питания — от <span className="highlight">{recommended} Вт</span>.
              Выбирайте качественные модели (Corsair, be quiet!, Seasonic).
            </>
          );
        }
        return "Блок питания — основа всей системы. Для игрового ПК с дискретной видеокартой берите от 600 Вт, сертификат не ниже 80+ Bronze. Модульные БП удобнее для сборки.";

      case "SSD":
        if (MB) {
          const mbSpecs = MB.specs?.join(" ").toLowerCase() || "";
          const hasM2 = mbSpecs.includes("m.2");
          const hasSata = mbSpecs.includes("sata");
          let interfaceSupport = "";
          if (hasM2 && hasSata) interfaceSupport = "M.2 NVMe и SATA";
          else if (hasM2) interfaceSupport = "M.2 NVMe";
          else if (hasSata) interfaceSupport = "SATA";
          else interfaceSupport = "неизвестный интерфейс";

          if (SSD) {
            const ssdInterface = SSD.interface || "";
            const ssdFormFactor = SSD.formFactor || "";
            if (ssdInterface.includes("NVMe") && !hasM2) {
              return (
                <>
                  ⚠️ Материнская плата (<span className="highlight">{MB.model}</span>) не поддерживает NVMe M.2.
                  Ваш SSD (<span className="highlight">{SSD.model}</span>) использует интерфейс NVMe, который не будет работать.
                  Выберите SATA SSD или замените материнскую плату.
                </>
              );
            }
            if (ssdInterface.includes("SATA") && !hasSata) {
              return (
                <>
                  ⚠️ Материнская плата (<span className="highlight">{MB.model}</span>) не поддерживает SATA (или нет свободных портов).
                  Ваш SSD (<span className="highlight">{SSD.model}</span>) использует SATA. Проверьте доступные разъёмы.
                </>
              );
            }
            if (ssdFormFactor === "M.2 2280" && !mbSpecs.includes("m.2")) {
              return (
                <>
                  ⚠️ SSD (<span className="highlight">{SSD.model}</span>) имеет форм-фактор M.2, но материнская плата (<span className="highlight">{MB.model}</span>) не имеет соответствующего разъёма.
                </>
              );
            }
            return (
              <>
                ✅ SSD (<span className="highlight">{SSD.model}</span>) совместим с материнской платой.
                Интерфейс <span className="highlight">{SSD.interface}</span> поддерживается.
                Убедитесь, что на материнской плате есть свободный слот M.2 или порт SATA.
              </>
            );
          }
          return (
            <>
              Материнская плата (<span className="highlight">{MB.model}</span>) поддерживает интерфейсы: <span className="highlight">{interfaceSupport}</span>.
              Рекомендуется NVMe M.2 для высокой скорости, SATA SSD — бюджетный вариант.
              Учтите форм-фактор (M.2 2280, 2.5").
            </>
          );
        }
        return "Убедитесь, что SSD совместим с материнской платой: интерфейс (NVMe PCIe или SATA) и форм-фактор (M.2 2280, 2.5\"). Для современных плат предпочтительнее M.2 NVMe.";

      default:
        return "Выберите категорию для получения детальных подсказок о совместимости.";
    }
  };

  return (
    <div className={blockClass}>
      <div className="help-header">
        <h3>Совместимость и рекомендации:</h3>
      </div>
      <div className="mode-buttons">
        <button className="mode-btn" onClick={() => onSwitchMode('game')}>🎮 Game</button>
        <button className="mode-btn" onClick={() => onSwitchMode('work')}>💼 Work</button>
      </div>
      <div className="help-content">{getHelpTextJSX()}</div>

      <div className="clear-button-container">
        <button className="clear-btn" onClick={onClearComponents}>
          🗑️ Удалить все комплектующие
        </button>
      </div>
    </div>
  );
}

export default BlockHelp;