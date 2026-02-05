const StudyList = ({ studies, onDeleteStudy }) => {
    if (studies.length === 0) {
        return (
            <div className="card">
                <h3>登録済み学習項目</h3>
                <p className="text-center" style={{ color: 'var(--color-text-tertiary)', marginTop: 'var(--spacing-lg)' }}>
                    まだ学習項目が登録されていません
                </p>
            </div>
        );
    }

    const formatDateDisplay = (dateString) => {
        const date = new Date(dateString + 'T00:00:00');
        const month = date.getMonth() + 1;
        const day = date.getDate();
        return `${month}/${day}`;
    };

    return (
        <div className="card">
            <h3>登録済み学習項目</h3>
            <div className="study-list">
                {studies.map((study) => (
                    <div key={study.id} className="study-item">
                        <div className="study-item-header">
                            <div>
                                <div className="study-item-date">
                                    学習開始: {formatDateDisplay(study.studyDate)}
                                </div>
                                <div className="study-item-title">{study.content}</div>
                            </div>
                            <button
                                className="btn btn-danger btn-small"
                                onClick={() => onDeleteStudy(study.id)}
                                aria-label="削除"
                            >
                                削除
                            </button>
                        </div>

                        <div className="study-item-reviews">
                            <div className="review-badge review-badge-1">
                                1回目: {formatDateDisplay(study.review1)}
                            </div>
                            <div className="review-badge review-badge-2">
                                2回目: {formatDateDisplay(study.review2)}
                            </div>
                            <div className="review-badge review-badge-3">
                                3回目: {formatDateDisplay(study.review3)}
                            </div>
                            <div className="review-badge review-badge-4">
                                4回目: {formatDateDisplay(study.review4)}
                            </div>
                            <div className="review-badge review-badge-5">
                                5回目: {formatDateDisplay(study.review5)}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudyList;
