import React, { useState } from 'react';
import WorldClockForm from './components/WorldClockForm';
import WorldClockList from './components/WorldClockList';
import './App.css';

// Строго описываем структуру данных одних часов
export interface ClockModel {
  id: string;
  title: string;
  timezone: number;
}

export default function App() {
  const [clocks, setClocks] = useState<ClockModel[]>([]);

  // Функция добавления новых часов
  const handleAddClock = (clock: ClockModel) => {
    setClocks((prevClocks) => [...prevClocks, clock]);
  };

  // Функция удаления часов по ID
  const handleRemoveClock = (id: string) => {
    setClocks((prevClocks) => prevClocks.filter(clock => clock.id !== id));
  };

  return (
    <div className="app-container">
      <WorldClockForm onAdd={handleAddClock} />
      <WorldClockList clocks={clocks} onRemove={handleRemoveClock} />
    </div>
  );
}