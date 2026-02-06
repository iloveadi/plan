import React, { useState } from 'react';
import {
    format,
    addMonths,
    subMonths,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    eachDayOfInterval,
    isSameMonth,
    isSameDay,
    isToday,
    parseISO
} from 'date-fns';
import { usePlannerEvents } from '../hooks/usePlannerEvents';
import EventModal from './EventModal';

const Calendar = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { events, addEvent, deleteEvent } = usePlannerEvents();

    const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
    const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
    const setToday = () => setCurrentDate(new Date());

    const handleDayClick = (day) => {
        setSelectedDate(day);
        setIsModalOpen(true);
    };

    const handleSaveEvent = (eventData) => {
        addEvent({
            ...eventData,
            date: selectedDate ? selectedDate.toISOString() : new Date().toISOString()
        });
    };

    const handleDeleteEvent = (e, id) => {
        e.stopPropagation();
        if (window.confirm('Delete this event?')) {
            deleteEvent(id);
        }
    };

    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const calendarDays = eachDayOfInterval({
        start: startDate,
        end: endDate,
    });

    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <div>
            <EventModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveEvent}
                defaultDate={selectedDate}
            />

            {/* Calendar Header */}
            <div className="calendar-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>
                        {format(currentDate, 'MMMM yyyy')}
                    </h2>
                    <button
                        onClick={setToday}
                        className="btn-primary"
                        style={{
                            padding: '0.4rem 1rem',
                            fontSize: '0.9rem',
                            backgroundColor: 'var(--accent-light)',
                            color: 'var(--accent-color)'
                        }}
                    >
                        Today
                    </button>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={prevMonth} className="btn-icon" aria-label="Previous month">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                    </button>
                    <button onClick={nextMonth} className="btn-icon" aria-label="Next month">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </button>
                </div>
            </div>

            {/* Calendar Grid */}
            <div className="calendar-grid">
                {/* Weekday Headers */}
                {weekDays.map(day => (
                    <div key={day} className="calendar-cell header-cell">
                        {day}
                    </div>
                ))}

                {/* Calendar Days */}
                {calendarDays.map((day) => {
                    const isCurrentMonth = isSameMonth(day, monthStart);
                    const isDayToday = isToday(day);

                    // Filter events for this day
                    const dayEvents = events.filter(event =>
                        isSameDay(parseISO(event.date), day)
                    );

                    return (
                        <div
                            key={day.toString()}
                            className={`calendar-cell ${!isCurrentMonth ? 'other-month' : ''} ${isDayToday ? 'current-day' : ''}`}
                            onClick={() => handleDayClick(day)}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                                <span className="day-number">
                                    {format(day, 'd')}
                                </span>
                            </div>

                            {/* Events list */}
                            <div className="events-container" style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginTop: '4px', width: '100%' }}>
                                {dayEvents.map(event => (
                                    <div
                                        key={event.id}
                                        className="event-chip"
                                        style={{
                                            backgroundColor: event.color,
                                            color: 'white',
                                            padding: '2px 4px',
                                            borderRadius: '4px',
                                            fontSize: '0.75rem',
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between'
                                        }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            // Edit logic could go here
                                        }}
                                        title={`${event.time} - ${event.title}`}
                                    >
                                        <span>{event.time && <span style={{ opacity: 0.8, marginRight: '4px' }}>{event.time}</span>}{event.title}</span>
                                        <button
                                            onClick={(e) => handleDeleteEvent(e, event.id)}
                                            style={{ background: 'none', border: 'none', color: 'white', padding: 0, marginLeft: '4px', cursor: 'pointer', opacity: 0.7 }}
                                        >
                                            &times;
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Calendar;
