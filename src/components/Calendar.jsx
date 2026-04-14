import React, { useState, useEffect } from 'react';
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  isSameMonth, 
  isSameDay, 
  addDays,
  setYear,
  setMonth
} from 'date-fns';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

const Calendar = ({ currentEvents, onDateClick, onAddEvent }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const renderHeader = () => {
    const years = Array.from({length: 10}, (_, i) => new Date().getFullYear() - 5 + i);
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    return (
      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-2">
           <select 
            value={currentMonth.getMonth()} 
            onChange={(e) => setCurrentMonth(setMonth(currentMonth, parseInt(e.target.value)))}
            className="bg-white border-2 border-primary rounded-lg px-2 py-1 text-sm font-semibold text-primary"
          >
            {months.map((m, i) => <option key={m} value={i}>{m}</option>)}
          </select>
        </div>

        <h2 className="text-secondary text-2xl font-bold uppercase tracking-widest">
          Schedule
        </h2>

        <div className="flex gap-2">
           <select 
            value={currentMonth.getFullYear()} 
            onChange={(e) => setCurrentMonth(setYear(currentMonth, parseInt(e.target.value)))}
            className="bg-white border-2 border-primary rounded-lg px-2 py-1 text-sm font-semibold text-primary"
          >
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
      </div>
    );
  };

  const renderDays = () => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return (
      <div className="grid grid-cols-7 mb-2">
        {days.map((day, i) => (
          <div key={i} className="text-center text-gray-400 font-bold text-sm">
            {day}
          </div>
        ))}
      </div>
    );
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;
    let formattedDate = "";

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        formattedDate = format(day, "d");
        const cloneDay = day;
        
        const hasEvents = currentEvents?.some(e => isSameDay(new Date(e.date.seconds * 1000), cloneDay));
        const isSelected = false; // We could track selected

        days.push(
          <div
            className={`h-24 border border-gray-100 p-2 cursor-pointer transition-all hover:bg-blue-50/50 relative
              ${!isSameMonth(day, monthStart) ? "bg-gray-50 text-gray-300" : "text-gray-700"}
              ${hasEvents ? "border-primary/40" : ""}
            `}
            key={day}
            onClick={() => onDateClick(cloneDay)}
          >
            <span className="text-sm font-semibold">{formattedDate}</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {currentEvents?.filter(e => isSameDay(new Date(e.date.seconds * 1000), cloneDay)).map((e, idx) => (
                <div key={idx} className="w-2 h-2 rounded-full bg-primary" />
              ))}
            </div>
            
            {isSameDay(day, new Date()) && (
              <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-secondary" />
            )}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="grid grid-cols-7" key={day}>
          {days}
        </div>
      );
      days = [];
    }
    return <div className="bg-white rounded-xl overflow-hidden border-2 border-primary/10">{rows}</div>;
  };

  return (
    <div className="w-full">
      {renderHeader()}
      {renderDays()}
      {renderCells()}
      
      <button 
        onClick={() => onAddEvent()}
        className="fixed bottom-8 right-8 bg-secondary text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center gap-2 font-bold"
      >
        <Plus size={24} />
        <span>New Mark</span>
      </button>
    </div>
  );
};

export default Calendar;
