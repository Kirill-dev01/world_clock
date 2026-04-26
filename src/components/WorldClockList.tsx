import React from 'react';
import { ClockModel } from '../App';
import WorldClock from './WorldClock';

interface WorldClockListProps {
    clocks: ClockModel[];
    onRemove: (id: string) => void;
}

export default function WorldClockList({ clocks, onRemove }: WorldClockListProps) {
    return (
        <div className="clock-list">
            {clocks.map((clock) => (
                <WorldClock key={clock.id} clock={clock} onRemove={onRemove} />
            ))}
        </div>
    );
}