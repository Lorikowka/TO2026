// src/components/SimulationPanel/ComparisonModule.tsx
// (Код остаётся **практически** без изменений, только убедимся в условии)
// ... (импорты как раньше)

import { useState } from "react";
import { ComparisonKey, ComparisonsMap } from "../../types";
import ResultCard from "../ui/ResultCard";

interface ComparisonModuleProps {
  state: 'IDLE' | 'LOADING' | 'DESTROYED'; // Явно указываем возможные состояния
  strengthMPa: number;
  className: string;
}

const ComparisonModule: React.FC<ComparisonModuleProps> = ({ state, strengthMPa, className }) => {
  const [activeComparison, setActiveComparison] = useState<ComparisonKey | null>(null);

  // 📌 Важно: если state !== 'DESTROYED', модуль скрыт (FR 3.1)
  // Это условие теперь сработает при смене класса, когда state становится IDLE
  if (state !== 'DESTROYED') return null;

  // ... (остальной код как раньше)
  const comparisons: ComparisonsMap = {
    cars: {
      title: `= ${calculateCars(strengthMPa).toFixed(1)} легковых автомобилей на ладони`,
      content: `(${calculateCars(strengthMPa).toFixed(1)} автомобилей на 100 см²)`
    },
    depth: {
      title: `= давление в глубинах Балтийского моря`,
      content: `Примерно ${Math.round(calculateDepth(strengthMPa))} метров глубины`
    },
    pressure: {
      title: `= давление в атмосферах`,
      content: `${calculateAtmospheres(strengthMPa).toFixed(0)} атмосфер`
    }
  };

  const activeItem = activeComparison ? comparisons[activeComparison] : undefined;

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-2">Сравнения:</h3>
      <div className="flex flex-wrap gap-2 mb-4">
        {(Object.keys(comparisons) as ComparisonKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setActiveComparison(activeComparison === key ? null : key)}
            className={`px-3 py-1 rounded-md text-sm transition-colors ${
              activeComparison === key
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {comparisons[key].title.split(' ').slice(0, 3).join(' ')}...
          </button>
        ))}
      </div>
      {activeItem && (
        <ResultCard
          title={activeItem.title}
          content={activeItem.content}
        />
      )}
    </div>
  );
};

export default ComparisonModule;

function calculateAtmospheres(strengthMPa: number): number {
  return strengthMPa / 0.101325;
}
function calculateDepth(strengthMPa: number): number {
  return strengthMPa * 100;
}

function calculateCars(strengthMPa: number): number {
  return strengthMPa / 10;
}

