// src/types/index.ts
export interface ConcreteClass {
  classID: string;
  label: string;
  strengthMPa: number;
  description: string;
}

export type SimulationState = 'IDLE' | 'LOADING' | 'DESTROYED';

export type ComparisonKey = 'cars' | 'depth' | 'pressure';

interface ComparisonItem {
  title: string;
  content: string;
}

export interface ComparisonsMap {
  cars: ComparisonItem;
  depth: ComparisonItem;
  pressure: ComparisonItem;
}