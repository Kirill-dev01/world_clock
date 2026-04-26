import React, { useState, useEffect } from 'react';
import { ClockModel } from '../App';

interface WorldClockProps {
    clock: ClockModel;
    onRemove: (id: string) => void;
}

export default function WorldClock({ clock, onRemove }: WorldClockProps) {
    const [time, setTime] = useState<Date>(new Date());

    useEffect(() => {
        // Функция обновления времени по формуле из задания
        const updateClock = () => {
            const now = new Date();
            const utc = now.getTime() + now.getTimezoneOffset() * 60000;
            const cityTime = new Date(utc + clock.timezone * 3600000);
            setTime(cityTime);
        };

        // Вызываем сразу, чтобы не ждать 1 секунду до первого обновления
        updateClock();

        // Запускаем интервал
        const intervalId = setInterval(updateClock, 1000);

        // Функция очистки (ComponentWillUnmount)
        // Она сработает, когда пользователь нажмет крестик и компонент удалится
        return () => {
            clearInterval(intervalId);
        };
    }, [clock.timezone]); // Зависимость: если зона изменится, таймер перезапустится

    // Форматируем время. Указываем timeZone: 'UTC', чтобы браузер не накинул локальное смещение поверх наших расчетов
    const formattedTime = time.toLocaleTimeString('ru-RU', {
        timeZone: 'UTC',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    return (
        <div className="clock-card">
            <div className="clock-header">
                <span className="clock-title">{clock.title}</span>
                <button className="btn-remove" onClick={() => onRemove(clock.id)}>✘</button>
            </div>
            <div className="clock-time">{formattedTime}</div>
        </div>
    );
}