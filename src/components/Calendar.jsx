import { useState } from 'react';
import {
    generateCalendarDays,
    getMonthName,
    getTodayString,
    isSameDay,
} from '../utils/reviewSchedule';

const Calendar = ({ studies }) => {
    const today = new Date();
    const [currentYear, setCurrentYear] = useState(today.getFullYear());
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());

    const goToPreviousMonth = () => {
        setCurrentMonth(prevMonth => {
            if (prevMonth === 0) {
                setCurrentYear(prevYear => prevYear - 1);
                return 11;
            } else {
                return prevMonth - 1;
            }
        });
    };

    const goToNextMonth = () => {
        setCurrentMonth(prevMonth => {
            if (prevMonth === 11) {
                setCurrentYear(prevYear => prevYear + 1);
                return 0;
            } else {
                return prevMonth + 1;
            }
        });
    };

    const calendarDays = generateCalendarDays(currentYear, currentMonth);
    const todayString = getTodayString();

    // 各日付に対応する学習・復習マーカーを取得
    const getMarkersForDate = (dateString) => {
        const markers = [];

        studies.forEach((study) => {
            // 学習内容を短縮表示用に処理
            const shortContent = study.content.length > 15
                ? study.content.substring(0, 15) + '...'
                : study.content;

            if (isSameDay(dateString, study.studyDate)) {
                markers.push({
                    type: 'study',
                    label: study.content,
                    displayText: shortContent
                });
            }
            if (isSameDay(dateString, study.review1)) {
                markers.push({
                    type: 'review-1',
                    label: `${study.content} (1回目)`,
                    displayText: `${shortContent} ①`
                });
            }
            if (isSameDay(dateString, study.review2)) {
                markers.push({
                    type: 'review-2',
                    label: `${study.content} (2回目)`,
                    displayText: `${shortContent} ②`
                });
            }
            if (isSameDay(dateString, study.review3)) {
                markers.push({
                    type: 'review-3',
                    label: `${study.content} (3回目)`,
                    displayText: `${shortContent} ③`
                });
            }
            if (isSameDay(dateString, study.review4)) {
                markers.push({
                    type: 'review-4',
                    label: `${study.content} (4回目)`,
                    displayText: `${shortContent} ④`
                });
            }
            if (isSameDay(dateString, study.review5)) {
                markers.push({
                    type: 'review-5',
                    label: `${study.content} (5回目)`,
                    displayText: `${shortContent} ⑤`
                });
            }
        });

        return markers;
    };

    const weekdays = ['日', '月', '火', '水', '木', '金', '土'];

    return (
        <div className="calendar-section">
            <div className="calendar-header">
                <h2 className="calendar-title">
                    {currentYear}年 {getMonthName(currentMonth)}
                </h2>
                <div className="calendar-nav">
                    <button
                        className="calendar-nav-btn"
                        onClick={goToPreviousMonth}
                        aria-label="前月"
                    >
                        ‹
                    </button>
                    <button
                        className="calendar-nav-btn"
                        onClick={goToNextMonth}
                        aria-label="次月"
                    >
                        ›
                    </button>
                </div>
            </div>

            <div className="calendar-grid">
                {weekdays.map((day) => (
                    <div key={day} className="calendar-weekday">
                        {day}
                    </div>
                ))}

                {calendarDays.map((day, index) => {
                    const markers = getMarkersForDate(day.dateString);
                    const isToday = isSameDay(day.dateString, todayString);

                    return (
                        <div
                            key={index}
                            className={`calendar-day ${!day.isCurrentMonth ? 'other-month' : ''} ${isToday ? 'today' : ''}`}
                        >
                            <div className="calendar-day-number">
                                {day.date.getDate()}
                            </div>

                            {markers.length > 0 && (
                                <div className="calendar-day-markers">
                                    {markers.map((marker, idx) => (
                                        <div
                                            key={idx}
                                            className={`calendar-marker marker-${marker.type}`}
                                            title={marker.label}
                                        >
                                            {marker.displayText}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Calendar;
