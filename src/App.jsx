import { useState, useEffect } from 'react';
import Calendar from './components/Calendar';
import StudyForm from './components/StudyForm';
import StudyList from './components/StudyList';
import TodayTasks from './components/TodayTasks';

const STORAGE_KEY = 'ebbinghaus-studies';

function App() {
  const [studies, setStudies] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // LocalStorageからデータを読み込み
  useEffect(() => {
    const savedStudies = localStorage.getItem(STORAGE_KEY);
    if (savedStudies) {
      try {
        setStudies(JSON.parse(savedStudies));
      } catch (error) {
        console.error('データの読み込みに失敗しました:', error);
      }
    }
    setIsLoaded(true);
  }, []);

  // データが変更されたらLocalStorageに保存（初回読み込み後のみ）
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(studies));
    }
  }, [studies, isLoaded]);

  const handleAddStudy = (newStudy) => {
    setStudies([...studies, newStudy]);
  };

  const handleDeleteStudy = (id) => {
    if (window.confirm('この学習項目を削除してもよろしいですか?')) {
      setStudies(studies.filter(study => study.id !== id));
    }
  };

  return (
    <div className="app-container">
      <div className="main-content">
        <aside className="sidebar">
          <StudyForm onAddStudy={handleAddStudy} />
          <StudyList studies={studies} onDeleteStudy={handleDeleteStudy} />
        </aside>

        <main>
          <TodayTasks studies={studies} />
          <Calendar studies={studies} />
        </main>
      </div>
    </div>
  );
}

export default App;
