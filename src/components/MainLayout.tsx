// src/components/MainLayout.tsx
import React from 'react';
import CatalogSection from './CatalogSection';
import SimulationPanel from './SimulationPanel';
import { ConcreteClass } from '../types';

interface MainLayoutProps {
  classes: ConcreteClass[];
  selectedClassId: string | null;
  onSelectClass: (id: string) => void;
  selectedClass: ConcreteClass | null;
}

const MainLayout: React.FC<MainLayoutProps> = ({ classes, selectedClassId, onSelectClass, selectedClass }) => {
  // ...
  return (
    <main className="container mx-auto p-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold mb-4">Каталог классов бетона</h2>
          <CatalogSection
            classes={classes}
            selectedClassId={selectedClassId}
            onSelectClass={onSelectClass}
            selectedClass={selectedClass} // ✅ Теперь это корректно
          />
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-4">Панель симуляции</h2>
          <SimulationPanel selectedClass={selectedClass} />
        </div>
      </div>
    </main>
  );
};

export default MainLayout;