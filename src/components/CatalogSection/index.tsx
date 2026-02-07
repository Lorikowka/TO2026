// src/components/CatalogSection/index.tsx
import React from 'react';
import ConcreteCard from './ConcreteCard';
import DetailPanel from './DetailPanel';
import { ConcreteClass } from '../../types';

interface CatalogSectionProps {
  classes: ConcreteClass[];
  selectedClassId: string | null;
  onSelectClass: (id: string) => void;
  selectedClass: ConcreteClass | null; // ✅ Добавьте эту строку
}

const CatalogSection: React.FC<CatalogSectionProps> = ({ 
  classes, 
  selectedClassId, 
  onSelectClass, 
  selectedClass // ✅ Извлеките пропс
}) => {
  const isDetailPanelOpen = !!selectedClass;

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {classes.map((cls) => (
        <ConcreteCard
          key={cls.classID}
          concrete={cls}
          isSelected={selectedClassId === cls.classID}
          onClick={() => onSelectClass(cls.classID)}
          isDetailPanelOpen={isDetailPanelOpen}
        />
      ))}
      {isDetailPanelOpen && selectedClass && (
        <div className="lg:col-span-4 mt-4">
          <DetailPanel concrete={selectedClass} />
        </div>
      )}
    </section>
  );
};

export default CatalogSection;