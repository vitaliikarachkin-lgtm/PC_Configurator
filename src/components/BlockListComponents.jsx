// BlockListComponents.jsx (исправленная версия)
import React, { useState, useMemo, useEffect } from "react";
import ComponentsCard from "./ComponentsCard";

function isCompatibleWithSelected(component, category, selected) {
  const { CPU, GPU, MB, RAM, PSU, SSD } = selected;

  switch (category) {
    case "CPU":
      if (MB) {
        if (component.socket !== MB.socket) return false;
        if (!component.chipset?.includes(MB.chipset)) return false;
      }
      return true;
    case "GPU":
      if (PSU && component.powerConsumption) {
        let totalPower = component.powerConsumption;
        if (CPU && CPU.tdp) totalPower += CPU.tdp;
        else if (CPU) totalPower += 125;
        else totalPower += 125;
        if (PSU.wattage < totalPower + 50) return false;
      }
      return true;
    case "ОЗУ":
      if (MB) {
        if (component.ddr !== MB.ddr) return false;
        const kitCount = (RAM?.length || 0) + 1;
        const maxKits = MB.ramSlots / 2;
        if (kitCount > maxKits) return false;
      }
      return true;
    case "MB":
      if (CPU && component.socket !== CPU.socket) return false;
      if (CPU && !CPU.chipset?.includes(component.chipset)) return false;
      if (RAM && RAM.length > 0 && RAM[0].ddr !== component.ddr) return false;
      return true;
    case "PSU":
      if (CPU || GPU) {
        let totalPower = (CPU?.tdp || 125) + (GPU?.powerConsumption || 200);
        if (component.wattage < totalPower + 50) return false;
      }
      return true;
    case "SSD":
      if (MB) {
        const mbSpecs = MB.specs.join(" ").toLowerCase();
        const ssdFormFactor = component.formFactor || "";
        const ssdInterface = component.interface || "";

        if (ssdFormFactor.toLowerCase().includes("m.2")) {
          if (!mbSpecs.includes("m.2")) return false;
          if (ssdInterface.toLowerCase().includes("sata") && !mbSpecs.includes("sata")) return false;
          return true;
        } else if (ssdFormFactor.includes("2.5")) {
          if (!mbSpecs.includes("sata")) return false;
          return true;
        } else if (ssdInterface.toLowerCase().includes("nvme")) {
          if (!mbSpecs.includes("m.2")) return false;
          return true;
        } else if (ssdInterface.toLowerCase().includes("sata")) {
          if (!mbSpecs.includes("sata")) return false;
          return true;
        }
        return true;
      }
      return true;
    default:
      return true;
  }
}

function BlockListC({
  openBlock,
  isClosing,
  selectedComponent,
  selectedComponents,
  onSelectComponentItem,
  componentsData   // <-- ДОБАВЛЕН ПРОПС
}) {
  const [filters, setFilters] = useState({
    CPU: { company: "", modelName: "", chipset: "", socket: "" },
    GPU: { company: "", modelName: "", version: "", vram: "" },
    ОЗУ: { company: "", speed: "", ddr: "", capacity: "", latency: "" },
    MB: { company: "", chipset: "", ddr: "", formFactor: "", socket: "" },
    PSU: { company: "", wattage: "", efficiency: "", modularity: "" },
    SSD: { company: "", capacity: "", interface: "", speed: "", formFactor: "" },
  });

  const resetFilters = () => {
    if (selectedComponent) {
      setFilters(prev => ({
        ...prev,
        [selectedComponent]: Object.keys(prev[selectedComponent]).reduce((acc, key) => ({ ...acc, [key]: "" }), {})
      }));
    }
  };

  useEffect(() => {
    if (selectedComponent) {
      resetFilters();
    }
  }, [selectedComponent]);

  // Используем переданные данные
  const currentComponents = componentsData?.[selectedComponent] || [];

  const getUnique = (items, key) => {
    const values = items.map(item => item[key]).filter(v => v != null && v !== "");
    return [...new Set(values)].sort();
  };

  const filterOptions = useMemo(() => {
    if (!selectedComponent) return {};
    const comps = currentComponents;
    switch (selectedComponent) {
      case "CPU":
        return {
          companies: getUnique(comps, "company"),
          models: getUnique(comps, "modelName"),
          chipsets: getUnique(comps, "chipset"),
          sockets: getUnique(comps, "socket"),
        };
      case "GPU":
        return {
          companies: getUnique(comps, "company"),
          models: getUnique(comps, "modelName"),
          versions: getUnique(comps.map(c => c.version || "Стандартная")),
          vrams: getUnique(comps, "vram"),
        };
      case "ОЗУ":
        return {
          companies: getUnique(comps, "company"),
          speeds: getUnique(comps, "speed"),
          ddr: getUnique(comps, "ddr"),
          capacities: getUnique(comps, "capacity"),
          latencies: getUnique(comps, "latency"),
        };
      case "MB":
        return {
          companies: getUnique(comps, "company"),
          chipsets: getUnique(comps, "chipset"),
          ddr: getUnique(comps, "ddr"),
          formFactors: getUnique(comps, "formFactor"),
          sockets: getUnique(comps, "socket"),
        };
      case "PSU":
        return {
          companies: getUnique(comps, "company"),
          wattages: getUnique(comps, "wattage"),
          efficiencies: getUnique(comps, "efficiency"),
          modularities: getUnique(comps, "modularity"),
        };
      case "SSD":
        return {
          companies: getUnique(comps, "company"),
          capacities: getUnique(comps, "capacity"),
          interfaces: getUnique(comps, "interface"),
          speeds: getUnique(comps, "speed"),
          formFactors: getUnique(comps, "formFactor"),
        };
      default:
        return {};
    }
  }, [selectedComponent, currentComponents]);

  const filteredComponents = useMemo(() => {
    if (!selectedComponent) return [];
    let filtered = [...currentComponents];
    const currentFilters = filters[selectedComponent] || {};

    for (const [key, value] of Object.entries(currentFilters)) {
      if (value && value !== "") {
        if (key === "version") {
          filtered = filtered.filter(c => (c.version || "Стандартная") === value);
        } else if (key === "speed" || key === "wattage") {
          filtered = filtered.filter(c => c[key] === parseInt(value));
        } else {
          filtered = filtered.filter(c => c[key] === value);
        }
      }
    }
    return filtered;
  }, [selectedComponent, currentComponents, filters]);

  const isAnyFilterActive = () => {
    if (!selectedComponent) return false;
    return Object.values(filters[selectedComponent]).some(v => v && v !== "");
  };

  const renderFilters = () => {
    if (!selectedComponent) {
      return (
        <div className="filter-placeholder">
          <p>Выберите категорию для отображения фильтров</p>
        </div>
      );
    }

    const opts = filterOptions;
    const currFilters = filters[selectedComponent];
    const updateFilter = (key, value) => {
      setFilters(prev => ({
        ...prev,
        [selectedComponent]: { ...prev[selectedComponent], [key]: value }
      }));
    };

    switch (selectedComponent) {
      case "CPU":
        return (
          <div className="filter-section">
            <div className="filter-group"><label>Компания</label><select value={currFilters.company} onChange={e => updateFilter("company", e.target.value)}><option value="">Все</option>{opts.companies?.map(c => <option key={c}>{c}</option>)}</select></div>
            <div className="filter-group"><label>Модель</label><select value={currFilters.modelName} onChange={e => updateFilter("modelName", e.target.value)}><option value="">Все</option>{opts.models?.map(m => <option key={m}>{m}</option>)}</select></div>
            <div className="filter-group"><label>Чипсет</label><select value={currFilters.chipset} onChange={e => updateFilter("chipset", e.target.value)}><option value="">Все</option>{opts.chipsets?.map(ch => <option key={ch}>{ch}</option>)}</select></div>
            <div className="filter-group"><label>Сокет</label><select value={currFilters.socket} onChange={e => updateFilter("socket", e.target.value)}><option value="">Все</option>{opts.sockets?.map(s => <option key={s}>{s}</option>)}</select></div>
          </div>
        );
      case "GPU":
        return (
          <div className="filter-section">
            <div className="filter-group"><label>Компания</label><select value={currFilters.company} onChange={e => updateFilter("company", e.target.value)}><option value="">Все</option>{opts.companies?.map(c => <option key={c}>{c}</option>)}</select></div>
            <div className="filter-group"><label>Модель</label><select value={currFilters.modelName} onChange={e => updateFilter("modelName", e.target.value)}><option value="">Все</option>{opts.models?.map(m => <option key={m}>{m}</option>)}</select></div>
            <div className="filter-group"><label>Видеопамять</label><select value={currFilters.vram} onChange={e => updateFilter("vram", e.target.value)}><option value="">Все</option>{opts.vrams?.map(v => <option key={v}>{v}</option>)}</select></div>
          </div>
        );
      case "ОЗУ":
        return (
          <div className="filter-section">
            <div className="filter-group"><label>Производитель</label><select value={currFilters.company} onChange={e => updateFilter("company", e.target.value)}><option value="">Все</option>{opts.companies?.map(c => <option key={c}>{c}</option>)}</select></div>
            <div className="filter-group"><label>Скорость (МГц)</label><select value={currFilters.speed} onChange={e => updateFilter("speed", e.target.value)}><option value="">Все</option>{opts.speeds?.map(s => <option key={s}>{s}</option>)}</select></div>
            <div className="filter-group"><label>Тип памяти</label><select value={currFilters.ddr} onChange={e => updateFilter("ddr", e.target.value)}><option value="">Все</option>{opts.ddr?.map(d => <option key={d}>{d}</option>)}</select></div>
            <div className="filter-group"><label>Объём</label><select value={currFilters.capacity} onChange={e => updateFilter("capacity", e.target.value)}><option value="">Все</option>{opts.capacities?.map(cap => <option key={cap}>{cap}</option>)}</select></div>
            <div className="filter-group"><label>Латентность (CL)</label><select value={currFilters.latency} onChange={e => updateFilter("latency", e.target.value)}><option value="">Все</option>{opts.latencies?.map(l => <option key={l}>{l}</option>)}</select></div>
          </div>
        );
      case "MB":
        return (
          <div className="filter-section">
            <div className="filter-group"><label>Компания</label><select value={currFilters.company} onChange={e => updateFilter("company", e.target.value)}><option value="">Все</option>{opts.companies?.map(c => <option key={c}>{c}</option>)}</select></div>
            <div className="filter-group"><label>Чипсет</label><select value={currFilters.chipset} onChange={e => updateFilter("chipset", e.target.value)}><option value="">Все</option>{opts.chipsets?.map(ch => <option key={ch}>{ch}</option>)}</select></div>
            <div className="filter-group"><label>Сокет</label><select value={currFilters.socket} onChange={e => updateFilter("socket", e.target.value)}><option value="">Все</option>{opts.sockets?.map(s => <option key={s}>{s}</option>)}</select></div>
            <div className="filter-group"><label>Тип памяти</label><select value={currFilters.ddr} onChange={e => updateFilter("ddr", e.target.value)}><option value="">Все</option>{opts.ddr?.map(d => <option key={d}>{d}</option>)}</select></div>
            <div className="filter-group"><label>Форм-фактор</label><select value={currFilters.formFactor} onChange={e => updateFilter("formFactor", e.target.value)}><option value="">Все</option>{opts.formFactors?.map(f => <option key={f}>{f}</option>)}</select></div>
          </div>
        );
      case "PSU":
        return (
          <div className="filter-section">
            <div className="filter-group"><label>Компания</label><select value={currFilters.company} onChange={e => updateFilter("company", e.target.value)}><option value="">Все</option>{opts.companies?.map(c => <option key={c}>{c}</option>)}</select></div>
            <div className="filter-group"><label>Мощность (Вт)</label><select value={currFilters.wattage} onChange={e => updateFilter("wattage", e.target.value)}><option value="">Все</option>{opts.wattages?.map(w => <option key={w}>{w}</option>)}</select></div>
            <div className="filter-group"><label>Сертификат</label><select value={currFilters.efficiency} onChange={e => updateFilter("efficiency", e.target.value)}><option value="">Все</option>{opts.efficiencies?.map(eff => <option key={eff}>{eff}</option>)}</select></div>
            <div className="filter-group"><label>Модульность</label><select value={currFilters.modularity} onChange={e => updateFilter("modularity", e.target.value)}><option value="">Все</option>{opts.modularities?.map(m => <option key={m}>{m}</option>)}</select></div>
          </div>
        );
      case "SSD":
        return (
          <div className="filter-section">
            <div className="filter-group"><label>Производитель</label><select value={currFilters.company} onChange={e => updateFilter("company", e.target.value)}><option value="">Все</option>{opts.companies?.map(c => <option key={c}>{c}</option>)}</select></div>
            <div className="filter-group"><label>Объём</label><select value={currFilters.capacity} onChange={e => updateFilter("capacity", e.target.value)}><option value="">Все</option>{opts.capacities?.map(cap => <option key={cap}>{cap}</option>)}</select></div>
            <div className="filter-group"><label>Интерфейс</label><select value={currFilters.interface} onChange={e => updateFilter("interface", e.target.value)}><option value="">Все</option>{opts.interfaces?.map(i => <option key={i}>{i}</option>)}</select></div>
            <div className="filter-group"><label>Скорость</label><select value={currFilters.speed} onChange={e => updateFilter("speed", e.target.value)}><option value="">Все</option>{opts.speeds?.map(s => <option key={s}>{s}</option>)}</select></div>
            <div className="filter-group"><label>Форм-фактор</label><select value={currFilters.formFactor} onChange={e => updateFilter("formFactor", e.target.value)}><option value="">Все</option>{opts.formFactors?.map(f => <option key={f}>{f}</option>)}</select></div>
          </div>
        );
      default:
        return <div className="filter-placeholder">Нет фильтров для этой категории</div>;
    }
  };

  const renderContent = () => {
    if (!selectedComponent) return <p className="empty-message">Выберите категорию комплектующих слева</p>;
    if (filteredComponents.length === 0) return <p className="empty-message">Нет компонентов, соответствующих выбранным фильтрам</p>;
    return (
      <div className="component-list">
        {filteredComponents.map((comp, idx) => {
          const isCompatible = isCompatibleWithSelected(comp, selectedComponent, selectedComponents);
          return (
            <ComponentsCard
              key={idx}
              component={comp}
              onSelect={onSelectComponentItem}
              selectedCategory={selectedComponent}
              isCompatible={isCompatible}
            />
          );
        })}
      </div>
    );
  };

  let blockClass = "";
  if (openBlock && !isClosing) blockClass = "BlockListC";
  else if (isClosing) blockClass = "BlockListC-hide";

  return (
    <div className={blockClass}>
      <div className="list-sticky-header">
        <h3 className="list-title">Список комплектующих</h3>
        {renderFilters()}
        <button className="filter-reset" onClick={resetFilters} disabled={!isAnyFilterActive()}>Сбросить все фильтры</button>
      </div>
      <div className="list-scrollable">{renderContent()}</div>
    </div>
  );
}

export default BlockListC;