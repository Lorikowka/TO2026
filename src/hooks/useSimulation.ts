// src/hooks/useSimulation.ts
import { useState, useRef, useCallback, useEffect } from 'react';
import { SimulationState } from '../types';

interface UseSimulationProps {
  targetStrength: number; // Будет меняться при выборе нового класса
  onComplete: () => void;
}

const DURATION_MS = 3500; // FR 2.2: 3.5 сек

export const useSimulation = ({ targetStrength, onComplete }: UseSimulationProps) => {
  const [currentLoad, setCurrentLoad] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [state, setState] = useState<SimulationState>('IDLE');
  const [isRunning, setIsRunning] = useState(false); // Для UI

  // Используем ref для хранения состояния анимации
  const animationFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const isAnimatingRef = useRef(false);

  // Функция сброса
  const internalReset = useCallback(() => {
    // Останавливаем анимацию
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    isAnimatingRef.current = false;
    setIsRunning(false);

    // Сбрасываем ref
    startTimeRef.current = null;

    // Сбрасываем состояние React
    setCurrentLoad(0);
    setProgress(0);
    setState('IDLE');
  }, []);

  // Функция анимации
  const animate = useCallback(() => {
    if (!isAnimatingRef.current || startTimeRef.current === null) return;

    const now = performance.now();
    const elapsed = now - startTimeRef.current;
    const progressFraction = Math.min(elapsed / DURATION_MS, 1); // Clamp to 1

    // Вычисляем значения
    const currentVal = progressFraction * targetStrength;
    const newProgress = progressFraction * 100;

    // Обновляем состояние React
    setCurrentLoad(parseFloat(currentVal.toFixed(2)));
    setProgress(parseFloat(newProgress.toFixed(2)));

    if (progressFraction < 1) {
      animationFrameRef.current = requestAnimationFrame(animate);
    } else {
      // Завершение симуляции
      isAnimatingRef.current = false;
      setIsRunning(false);
      setState('DESTROYED');
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
      onComplete(); // Trigger post-simulation actions
    }
  }, [targetStrength, onComplete]); // Зависимость от targetStrength

  const startTest = useCallback(() => {
    if (state === 'IDLE' || state === 'DESTROYED') {
      // Сброс перед запуском (на всякий случай, если state был DESTROYED)
      // Но при смене класса, это не вызывается, сброс делает эффект ниже
      if(state === 'DESTROYED') {
        internalReset();
      }

      // Устанавливаем состояние загрузки
      setState('LOADING');
      setIsRunning(true);

      // Сбрасываем анимацию
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }

      // Устанавливаем ref
      startTimeRef.current = performance.now();
      isAnimatingRef.current = true;

      // Запускаем анимацию
      animationFrameRef.current = requestAnimationFrame(animate);
    }
  }, [state, animate, internalReset]);

  // !!!! Ключевой эффект: сбрасывает симуляцию при изменении targetStrength !!!!
  useEffect(() => {
    // targetStrength изменился (выбрали новый класс бетона)
    // Нужно сбросить текущую симуляцию
    internalReset();
  }, [targetStrength, internalReset]); // Зависимость от targetStrength

  return {
    currentLoad,
    progress,
    state,
    startTest,
    reset: internalReset, // По прежнему можно вызвать вручную
    isRunning,
  };
};