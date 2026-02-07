import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import MainLayout from '../components/MainLayout';
import { ConcreteClass } from '../types';

// Import the JSON data
import configData from '../data/config.json';

const App: React.FC = () => {
  const [classes] = useState<ConcreteClass[]>(configData);
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);
  const [selectedClass, setSelectedClass] = useState<ConcreteClass | null>(null);

  useEffect(() => {
    if (selectedClassId) {
      const foundClass = classes.find(cls => cls.classID === selectedClassId);
      setSelectedClass(foundClass || null);
    } else {
      setSelectedClass(null);
    }
  }, [selectedClassId, classes]);

  const handleSelectClass = (id: string) => {
    setSelectedClassId(id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <MainLayout
        classes={classes}
        selectedClassId={selectedClassId}
        onSelectClass={handleSelectClass}
        selectedClass={selectedClass}
      />
    </div>
  );
};

export default App;