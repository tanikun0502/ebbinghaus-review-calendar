import { useState } from 'react';
import { calculateReviewSchedule, getTodayString } from '../utils/reviewSchedule';

const StudyForm = ({ onAddStudy }) => {
    const [studyDate, setStudyDate] = useState(getTodayString());
    const [studyContent, setStudyContent] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!studyContent.trim()) {
            alert('学習内容を入力してください');
            return;
        }

        const schedule = calculateReviewSchedule(studyDate);
        const newStudy = {
            id: Date.now(),
            content: studyContent,
            ...schedule,
        };

        onAddStudy(newStudy);

        // フォームをリセット
        setStudyContent('');
        setStudyDate(getTodayString());
    };

    return (
        <div className="card">
            <h3>新しい学習を登録</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label" htmlFor="study-date">
                        学習開始日
                    </label>
                    <input
                        id="study-date"
                        type="date"
                        className="form-input"
                        value={studyDate}
                        onChange={(e) => setStudyDate(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="study-content">
                        学習内容
                    </label>
                    <textarea
                        id="study-content"
                        className="form-textarea"
                        value={studyContent}
                        onChange={(e) => setStudyContent(e.target.value)}
                        placeholder="例: 英単語100語、数学の微分積分"
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    学習を登録
                </button>
            </form>

            <div className="legend mt-lg">
                <div className="legend-title">復習スケジュール</div>
                <div className="legend-items">
                    <div className="legend-item">
                        <div className="legend-color" style={{ background: 'var(--color-study-day)' }}></div>
                        <span className="legend-label">学習日</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-color" style={{ background: 'var(--color-review-1)' }}></div>
                        <span className="legend-label">1回目: 翌日</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-color" style={{ background: 'var(--color-review-2)' }}></div>
                        <span className="legend-label">2回目: 3日後</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-color" style={{ background: 'var(--color-review-3)' }}></div>
                        <span className="legend-label">3回目: 1週間後</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-color" style={{ background: 'var(--color-review-4)' }}></div>
                        <span className="legend-label">4回目: 2週間後</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-color" style={{ background: 'var(--color-review-5)' }}></div>
                        <span className="legend-label">5回目: 1ヶ月後</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudyForm;
