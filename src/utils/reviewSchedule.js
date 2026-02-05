/**
 * エビングハウスの忘却曲線に基づく復習スケジュール計算
 */

/**
 * 復習間隔の定義（日数）
 */
export const REVIEW_INTERVALS = {
  REVIEW_1: 1,      // 翌日
  REVIEW_2: 3,      // 3日後
  REVIEW_3: 7,      // 1週間後
  REVIEW_4: 14,     // 2週間後
  REVIEW_5: 30,     // 1ヶ月後
};

/**
 * 日付に日数を加算する
 * @param {Date} date - 基準日
 * @param {number} days - 加算する日数
 * @returns {Date} 計算後の日付
 */
export const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

/**
 * 日付を YYYY-MM-DD 形式の文字列に変換
 * @param {Date} date - 変換する日付
 * @returns {string} YYYY-MM-DD 形式の文字列
 */
export const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * 文字列から日付オブジェクトを生成
 * @param {string} dateString - YYYY-MM-DD 形式の日付文字列
 * @returns {Date} 日付オブジェクト
 */
export const parseDate = (dateString) => {
  return new Date(dateString + 'T00:00:00');
};

/**
 * 学習開始日から全ての復習日を計算
 * @param {string} studyDateString - 学習開始日 (YYYY-MM-DD)
 * @returns {Object} 復習スケジュール
 */
export const calculateReviewSchedule = (studyDateString) => {
  const studyDate = parseDate(studyDateString);

  return {
    studyDate: studyDateString,
    review1: formatDate(addDays(studyDate, REVIEW_INTERVALS.REVIEW_1)),
    review2: formatDate(addDays(studyDate, REVIEW_INTERVALS.REVIEW_1 + REVIEW_INTERVALS.REVIEW_2)),
    review3: formatDate(addDays(studyDate, REVIEW_INTERVALS.REVIEW_1 + REVIEW_INTERVALS.REVIEW_2 + REVIEW_INTERVALS.REVIEW_3)),
    review4: formatDate(addDays(studyDate, REVIEW_INTERVALS.REVIEW_1 + REVIEW_INTERVALS.REVIEW_2 + REVIEW_INTERVALS.REVIEW_3 + REVIEW_INTERVALS.REVIEW_4)),
    review5: formatDate(addDays(studyDate, REVIEW_INTERVALS.REVIEW_1 + REVIEW_INTERVALS.REVIEW_2 + REVIEW_INTERVALS.REVIEW_3 + REVIEW_INTERVALS.REVIEW_4 + REVIEW_INTERVALS.REVIEW_5)),
  };
};

/**
 * 2つの日付が同じ日かどうかを判定
 * @param {Date|string} date1 - 日付1
 * @param {Date|string} date2 - 日付2
 * @returns {boolean} 同じ日の場合true
 */
export const isSameDay = (date1, date2) => {
  const d1 = typeof date1 === 'string' ? parseDate(date1) : date1;
  const d2 = typeof date2 === 'string' ? parseDate(date2) : date2;

  return d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();
};

/**
 * 今日の日付を YYYY-MM-DD 形式で取得
 * @returns {string} 今日の日付
 */
export const getTodayString = () => {
  return formatDate(new Date());
};

/**
 * 月の最初の日を取得
 * @param {number} year - 年
 * @param {number} month - 月 (0-11)
 * @returns {Date} 月の最初の日
 */
export const getFirstDayOfMonth = (year, month) => {
  return new Date(year, month, 1);
};

/**
 * 月の最後の日を取得
 * @param {number} year - 年
 * @param {number} month - 月 (0-11)
 * @returns {Date} 月の最後の日
 */
export const getLastDayOfMonth = (year, month) => {
  return new Date(year, month + 1, 0);
};

/**
 * カレンダー表示用の日付配列を生成
 * @param {number} year - 年
 * @param {number} month - 月 (0-11)
 * @returns {Array} カレンダー表示用の日付配列
 */
export const generateCalendarDays = (year, month) => {
  const firstDay = getFirstDayOfMonth(year, month);
  const lastDay = getLastDayOfMonth(year, month);
  const days = [];

  // 月の最初の週の前月の日付を追加
  const firstDayOfWeek = firstDay.getDay(); // 0 = 日曜日, 1 = 月曜日, ...
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    const date = new Date(year, month, 0 - i);
    days.push({
      date: date,
      dateString: formatDate(date),
      isCurrentMonth: false,
    });
  }

  // 当月の日付を追加
  for (let day = 1; day <= lastDay.getDate(); day++) {
    const date = new Date(year, month, day);
    days.push({
      date: date,
      dateString: formatDate(date),
      isCurrentMonth: true,
    });
  }

  // 月の最後の週の翌月の日付を追加
  const remainingDays = 42 - days.length; // 6週間分 (6 * 7 = 42)
  for (let day = 1; day <= remainingDays; day++) {
    const date = new Date(year, month + 1, day);
    days.push({
      date: date,
      dateString: formatDate(date),
      isCurrentMonth: false,
    });
  }

  return days;
};

/**
 * 月名を取得
 * @param {number} month - 月 (0-11)
 * @returns {string} 月名
 */
export const getMonthName = (month) => {
  const monthNames = [
    '1月', '2月', '3月', '4月', '5月', '6月',
    '7月', '8月', '9月', '10月', '11月', '12月'
  ];
  return monthNames[month];
};
