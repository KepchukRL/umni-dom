import React, { useState } from 'react';
import MetricsBar from './MetricsBar';
import WidgetsGrid from './WidgetsGrid';
import AddWidgetModal from '../Modals/AddWidgetModal';
import styles from './Dashboard.module.css';

const Dashboard = ({ onNavigate, activePage = 'main' }) => {
  const [activePageInternal, setActivePageInternal] = useState('main');
  const [showAddWidget, setShowAddWidget] = useState(false);
  const [widgets, setWidgets] = useState([]);

  // Показатели для главной страницы
  const [cameraUrl, setCameraUrl] = useState('');
  const [roomConsumption] = useState({
    kitchen: 35,
    living: 25,
    toilet: 10,
    bathroom: 15,
    bedroom: 12,
    hallway: 3
  });

  const handleAddWidget = (widgetData) => {
    if (widgets.length < 5) {
      setWidgets(prev => [...prev, widgetData]);
    } else {
      alert('Достигнуто максимальное количество виджетов (5)');
    }
  };

  const handleRemoveWidget = (widgetId) => {
    setWidgets(prev => prev.filter(w => w.id !== widgetId));
  };

  const getCurrentDate = () => {
    const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    const date = new Date();
    return {
      day: days[date.getDay()],
      date: date.toLocaleDateString('ru-RU')
    };
  };

  const handleNavigate = (page) => {
    if (page === 'settings' || page === 'history') {
      onNavigate(page);
    } else {
      setActivePageInternal(page);
    }
  };

  return (
    <div className={styles.dashboard}>
      <div className={styles.mainContent}>
        {/* Первая линия */}
        <div className={styles.firstLine}>
          {/* Столбец кнопок навигации */}
          <div className={styles.navColumn}>
            <button 
              className={`${styles.navButton} ${activePageInternal === 'main' ? styles.active : ''}`}
              onClick={() => handleNavigate('main')}
            >
              Главная
            </button>
            <button 
              className={`${styles.navButton} ${activePage === 'settings' ? styles.active : ''}`}
              onClick={() => handleNavigate('settings')}
            >
              Настройки
            </button>
            <button 
              className={`${styles.navButton} ${activePage === 'history' ? styles.active : ''}`}
              onClick={() => handleNavigate('history')}
            >
              История
            </button>
          </div>

          {/* Блок с показателями */}
          <div className={styles.metricsGrid}>
            {/* Камера */}
            <div className={styles.metricCard}>
              <h3>Камера</h3>
              <input
                type="text"
                placeholder="Вставьте ссылку OBS ninja"
                value={cameraUrl}
                onChange={(e) => setCameraUrl(e.target.value)}
                className={styles.cameraInput}
              />
              {cameraUrl && (
                <div className={styles.cameraPreview}>
                  <iframe
                    src={cameraUrl}
                    title="Camera feed"
                    width="100%"
                    height="200"
                    frameBorder="0"
                    allowFullScreen
                  />
                </div>
              )}
            </div>

            {/* Потребление комнат */}
            <div className={styles.metricCard}>
              <h3>Потребление комнат</h3>
              <div className={styles.consumptionContainer}>
                <div className={styles.donutChart}>
                  <svg viewBox="0 0 100 100" className={styles.donut}>
                    {Object.entries(roomConsumption).map(([room, percent], index) => {
                      const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#D4A5A5'];
                      const offset = Object.values(roomConsumption)
                        .slice(0, index)
                        .reduce((acc, val) => acc + val, 0);
                      
                      return (
                        <circle
                          key={room}
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke={colors[index]}
                          strokeWidth="10"
                          strokeDasharray={`${percent} ${100 - percent}`}
                          strokeDashoffset={-offset}
                          transform="rotate(-90 50 50)"
                          style={{ transition: 'stroke-dashoffset 0.3s' }}
                        />
                      );
                    })}
                  </svg>
                </div>
                <div className={styles.roomList}>
                  {Object.entries(roomConsumption).map(([room, percent], index) => {
                    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#D4A5A5'];
                    const roomNames = {
                      kitchen: 'Кухня',
                      living: 'Зал',
                      toilet: 'Туалет',
                      bathroom: 'Ванна',
                      bedroom: 'Спальня',
                      hallway: 'Коридор'
                    };
                    return (
                      <div key={room} className={styles.roomItem}>
                        <span className={styles.colorDot} style={{ backgroundColor: colors[index] }} />
                        <span className={styles.roomName}>{roomNames[room]}</span>
                        <span className={styles.roomPercent}>{percent}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Календарь */}
            <div className={styles.metricCard}>
              <h3>Календарь</h3>
              <div className={styles.calendar}>
                <div className={styles.day}>{getCurrentDate().day}</div>
                <div className={styles.date}>{getCurrentDate().date}</div>
              </div>
            </div>

            {/* Количество виджетов */}
            <div className={styles.metricCard}>
              <h3>Количество виджетов</h3>
              <div className={styles.widgetCount}>
                <span className={styles.count}>{widgets.length}</span>
                <span className={styles.maxCount}>/5</span>
              </div>
            </div>

            {/* Показатели датчиков */}
            <div className={`${styles.metricCard} ${styles.fullWidth}`}>
              <MetricsBar />
            </div>
          </div>
        </div>

        {/* Вторая линия - Виджеты */}
        <div className={styles.secondLine}>
          <button 
            className={styles.addWidgetButton}
            onClick={() => setShowAddWidget(true)}
          >
            <span className={styles.plusIcon}>+</span>
          </button>
          
          <WidgetsGrid 
            widgets={widgets}
            onRemove={handleRemoveWidget}
          />
        </div>

        {showAddWidget && (
          <AddWidgetModal 
            onClose={() => setShowAddWidget(false)}
            onAdd={handleAddWidget}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;