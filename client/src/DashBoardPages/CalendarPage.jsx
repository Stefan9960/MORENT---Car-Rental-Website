import React, { useState } from 'react';

export default function CalendarPage() {
    const [currentDate, setCurrentDate] = useState(new Date(2024, 10, 1));
    const [selectedDate, setSelectedDate] = useState(null);

    const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
    ];

    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        return { firstDay, daysInMonth };
    };

    const { firstDay, daysInMonth } = getDaysInMonth(currentDate);

    const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const bookings = [
        { date: 15, car: "Sport", time: "10:00 AM - 2:00 PM" },
        { date: 22, car: "SUV", time: "9:00 AM - 5:00 PM" },
        { date: 28, car: "Sedan", time: "1:00 PM - 4:00 PM" }
    ];

    const hasBooking = (day) => bookings.find(b => b.date === day);

    return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6 px-4 lg:px-0">

      {/* CALENDAR */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <div className="flex gap-2">
                <button onClick={previousMonth} className="p-2 hover:bg-gray-100 rounded-lg">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-lg">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </div>

        {/* Weekdays */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div
                key={day}
                className="text-center text-[10px] sm:text-sm font-semibold text-gray-500 py-1 sm:py-2"
            >
                {day}
            </div>
            ))}
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {Array(firstDay).fill(null).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square"></div>
            ))}

            {Array(daysInMonth).fill(null).map((_, i) => {
            const day = i + 1;
            const booking = hasBooking(day);

            return (
            <button
                key={day}
                onClick={() => setSelectedDate(day)}
                className={`aspect-square flex items-center justify-center rounded-md text-xs sm:text-sm font-medium transition-colors 
                ${
                    booking
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : selectedDate === day
                    ? 'bg-blue-100 text-blue-600'
                    : 'hover:bg-gray-100 text-gray-700'
                }
                `}>
                {day}
            </button>
            );
            })}
        </div>
    </div>

      {/* UPCOMING BOOKINGS */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Upcoming Bookings</h2>

            <div className="space-y-3 sm:space-y-4">
                {bookings.map((booking, idx) => (
                <div key={idx} className="p-3 sm:p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-start gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                            </svg>
                        </div>

                        <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-900 mb-1">{booking.car}</h3>

                            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 mb-1">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span>{monthNames[currentDate.getMonth()]} {booking.date}</span>
                            </div>

                            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>{booking.time}</span>
                            </div>

                        </div>
                    </div>
                </div>
                ))}
            </div>
        </div>
    </div>
    );
}
