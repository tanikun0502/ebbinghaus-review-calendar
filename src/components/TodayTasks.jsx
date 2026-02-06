import { useState, useEffect } from 'react';

const TodayTasks = ({ studies }) => {
    const [completedTasks, setCompletedTasks] = useState([]);
    const [fadingTasks, setFadingTasks] = useState([]);

    const getTodayString = () => {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const isSameDay = (date1, date2) => {
        const d1 = typeof date1 === 'string' ? new Date(date1 + 'T00:00:00') : date1;
        const d2 = typeof date2 === 'string' ? new Date(date2 + 'T00:00:00') : date2;

        return d1.getFullYear() === d2.getFullYear() &&
            d1.getMonth() === d2.getMonth() &&
            d1.getDate() === d2.getDate();
    };

    // LocalStorageから完了済みタスクを読み込み
    useEffect(() => {
        const todayString = getTodayString();
        const savedCompleted = localStorage.getItem(`completed-tasks-${todayString}`);
        if (savedCompleted) {
            try {
                setCompletedTasks(JSON.parse(savedCompleted));
            } catch (error) {
                console.error('完了済みタスクの読み込みに失敗しました:', error);
            }
        }
    }, []);

    // 完了済みタスクをLocalStorageに保存
    useEffect(() => {
        const todayString = getTodayString();
        localStorage.setItem(`completed-tasks-${todayString}`, JSON.stringify(completedTasks));
    }, [completedTasks]);

    const handleTaskComplete = (taskId) => {
        // フェードアウトアニメーション開始
        setFadingTasks([...fadingTasks, taskId]);

        // 500ms後に完了済みリストに追加（アニメーション完了後）
        setTimeout(() => {
            setCompletedTasks([...completedTasks, taskId]);
            setFadingTasks(fadingTasks.filter(id => id !== taskId));
        }, 500);
    };

    const todayString = getTodayString();
    const todayTasks = [];

    studies.forEach((study) => {
        if (isSameDay(todayString, study.studyDate)) {
            const taskId = `${study.id}-study`;
            if (!completedTasks.includes(taskId)) {
                todayTasks.push({
                    id: taskId,
                    content: study.content,
                    type: 'study',
                    label: '初回学習'
                });
            }
        }
        if (isSameDay(todayString, study.review1)) {
            const taskId = `${study.id}-review1`;
            if (!completedTasks.includes(taskId)) {
                todayTasks.push({
                    id: taskId,
                    content: study.content,
                    type: 'review-1',
                    label: '2回目の学習'
                });
            }
        }
        if (isSameDay(todayString, study.review2)) {
            const taskId = `${study.id}-review2`;
            if (!completedTasks.includes(taskId)) {
                todayTasks.push({
                    id: taskId,
                    content: study.content,
                    type: 'review-2',
                    label: '3回目の学習'
                });
            }
        }
        if (isSameDay(todayString, study.review3)) {
            const taskId = `${study.id}-review3`;
            if (!completedTasks.includes(taskId)) {
                todayTasks.push({
                    id: taskId,
                    content: study.content,
                    type: 'review-3',
                    label: '4回目の学習'
                });
            }
        }
        if (isSameDay(todayString, study.review4)) {
            const taskId = `${study.id}-review4`;
            if (!completedTasks.includes(taskId)) {
                todayTasks.push({
                    id: taskId,
                    content: study.content,
                    type: 'review-4',
                    label: '5回目の学習'
                });
            }
        }
        if (isSameDay(todayString, study.review5)) {
            const taskId = `${study.id}-review5`;
            if (!completedTasks.includes(taskId)) {
                todayTasks.push({
                    id: taskId,
                    content: study.content,
                    type: 'review-5',
                    label: '6回目の学習'
                });
            }
        }
    });

    if (todayTasks.length === 0) {
        return (
            <div className="today-tasks-empty">
                <div className="today-tasks-icon">✨</div>
                <p>今日の学習・復習はすべて完了しました!</p>
            </div>
        );
    }

    return (
        <div className="today-tasks">
            <h3 className="today-tasks-title">
                📅 今日のタスク ({todayTasks.length}件)
            </h3>
            <div className="today-tasks-list">
                {todayTasks.map((task) => (
                    <div
                        key={task.id}
                        className={`today-task-item task-${task.type} ${fadingTasks.includes(task.id) ? 'fading-out' : ''}`}
                    >
                        <input
                            type="checkbox"
                            className="today-task-checkbox"
                            onChange={() => handleTaskComplete(task.id)}
                            id={task.id}
                            disabled={fadingTasks.includes(task.id)}
                        />
                        <label htmlFor={task.id} className="today-task-label">
                            <div className="today-task-badge">{task.label}</div>
                            <div className="today-task-content">{task.content}</div>
                        </label>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TodayTasks;
