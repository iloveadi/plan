import { useState, useEffect } from 'react';

const STORAGE_KEY = 'family_planner_events';

export const usePlannerEvents = () => {
    const [events, setEvents] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error("Failed to load events", e);
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
        } catch (e) {
            console.error("Failed to save events", e);
        }
    }, [events]);

    const addEvent = (newEvent) => {
        setEvents(prev => [...prev, { ...newEvent, id: Date.now().toString() }]);
    };

    const deleteEvent = (id) => {
        setEvents(prev => prev.filter(e => e.id !== id));
    };

    const updateEvent = (updatedEvent) => {
        setEvents(prev => prev.map(e => e.id === updatedEvent.id ? updatedEvent : e));
    };

    return { events, addEvent, deleteEvent, updateEvent };
};
