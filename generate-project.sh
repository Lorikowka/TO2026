#!/bin/bash

# Создаём корневую папку src
mkdir -p src/{components/CatalogSection,components/SimulationPanel,components/ui,data,types,hooks,utils}

# Функция для создания пустого React-компонента
create_component() {
  echo "import React from 'react';

interface ${1}Props {}

const ${1}: React.FC<${1}Props> = () => {
  return <div>${1}</div>;
};

export default ${1};
" > "$2"
}

# Функция для создания пустого TS-файла
create_ts_file() {
  echo "// TODO: Define types
export {};
" > "$1"
}

# Функция для создания пустого util-файла
create_util_file() {
  echo "// Utility functions
export {};
" > "$1"
}

# Функция для создания пустого хука
create_hook_file() {
  echo "import { useState } from 'react';

// TODO: Implement simulation logic
const useSimulation = () => {
  const [state, setState] = useState();

  return { state };
};

export default useSimulation;
" > "$1"
}

# --- Создание файлов ---

# components/
create_component "App" "src/components/App.tsx"
create_component "Header" "src/components/Header.tsx"
create_component "MainLayout" "src/components/MainLayout.tsx"

create_component "ConcreteCard" "src/components/CatalogSection/ConcreteCard.tsx"
echo "export { default } from './ConcreteCard';" > src/components/CatalogSection/index.tsx

create_component "Visualizer" "src/components/SimulationPanel/Visualizer.tsx"
create_component "MetricsDisplay" "src/components/SimulationPanel/MetricsDisplay.tsx"
create_component "ControlGroup" "src/components/SimulationPanel/ControlGroup.tsx"
create_component "ComparisonModule" "src/components/SimulationPanel/ComparisonModule.tsx"
echo "export { default as Visualizer } from './Visualizer';
export { default as MetricsDisplay } from './MetricsDisplay';
export { default as ControlGroup } from './ControlGroup';
export { default as ComparisonModule } from './ComparisonModule';
" > src/components/SimulationPanel/index.tsx

create_component "Badge" "src/components/ui/Badge.tsx"
create_component "ProgressBar" "src/components/ui/ProgressBar.tsx"
create_component "ResultCard" "src/components/ui/ResultCard.tsx"

# data/
echo '{}' > src/data/config.json

# types/
create_ts_file "src/types/index.ts"

# hooks/
create_hook_file "src/hooks/useSimulation.ts"

# utils/
create_util_file "src/utils/calculations.ts"

# index.tsx (точка входа)
echo "import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './components/App';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(<App />);
" > src/index.tsx

echo "✅ Структура проекта успешно создана!"