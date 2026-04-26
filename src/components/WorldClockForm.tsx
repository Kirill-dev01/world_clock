import React, { useState } from 'react';
import { ClockModel } from '../App';

interface WorldClockFormProps {
    onAdd: (clock: ClockModel) => void;
}

export default function WorldClockForm({ onAdd }: WorldClockFormProps) {
    const [title, setTitle] = useState('');
    const [timezone, setTimezone] = useState('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!title || !timezone) return;

        // Создаем объект новых часов
        const newClock: ClockModel = {
            id: Date.now().toString(), // Генерируем уникальный ID
            title: title,
            timezone: parseFloat(timezone), // Превращаем строку в число
        };

        onAdd(newClock);

        // Очищаем форму
        setTitle('');
        setTimezone('');
    };

    return (
        <form className="clock-form" onSubmit={handleSubmit}>
            <div className="input-group">
                <label htmlFor="title">Название</label>
                <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
            </div>
            <div className="input-group">
                <label htmlFor="timezone">Временная зона</label>
                <input
                    type="number"
                    id="timezone"
                    step="0.1" // На случай дробных зон (например, Индия +5.5)
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    required
                />
            </div>
            <button type="submit" className="btn-add">Добавить</button>
        </form>
    );
}