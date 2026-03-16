import React, { useState } from 'react';
import styles from './Modals.module.css';

const AddWidgetModal = ({ onClose, onAdd }) => {
  const [step, setStep] = useState(1);
  const [widgetData, setWidgetData] = useState({
    name: '',
    type: 'Лампа',
    brightness: 50,
    warmth: 50,
    showLastMotion: false,
    batteryCapacity: '',
    pin: '',
    confirmPin: ''
  });

  const widgetTypes = [
    'Лампа', 'Розетка', 'Влажность', 'Датчик движения', 
    'Потребление', 'Ёмкость аккумулятора', 'Замок'
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setWidgetData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleNext = () => {
    if (step === 1 && widgetData.name.trim()) {
      setStep(2);
    }
  };

  const handleAdd = () => {
    // Валидация для замка
    if (widgetData.type === 'Замок' && widgetData.pin !== widgetData.confirmPin) {
      alert('Пин-коды не совпадают');
      return;
    }
    if (widgetData.type === 'Замок' && (!widgetData.pin || widgetData.pin.length !== 4)) {
      alert('Пин-код должен состоять из 4 цифр');
      return;
    }

    onAdd({
      ...widgetData,
      id: Date.now(),
      createdAt: new Date().toISOString()
    });
    onClose();
  };

  const renderTypeSpecificFields = () => {
    switch (widgetData.type) {
      case 'Лампа':
        return (
          <div className={styles.slidersContainer}>
            <div className={styles.sliderGroup}>
              <label>Яркость: {widgetData.brightness}%</label>
              <input
                type="range"
                name="brightness"
                min="0"
                max="100"
                value={widgetData.brightness}
                onChange={handleChange}
                className={styles.slider}
              />
            </div>
            <div className={styles.sliderGroup}>
              <label>Теплота: {widgetData.warmness}%</label>
              <input
                type="range"
                name="warmness"
                min="0"
                max="100"
                value={widgetData.warmness}
                onChange={handleChange}
                className={styles.slider}
              />
            </div>
          </div>
        );

      case 'Датчик движения':
        return (
          <div className={styles.checkboxGroup}>
            <label>
              <input
                type="checkbox"
                name="showLastMotion"
                checked={widgetData.showLastMotion}
                onChange={handleChange}
              />
              Указывать последний момент движения
            </label>
          </div>
        );

      case 'Ёмкость аккумулятора':
        return (
          <div className={styles.formGroup}>
            <label>Ёмкость (мАч)</label>
            <input
              type="number"
              name="batteryCapacity"
              value={widgetData.batteryCapacity}
              onChange={handleChange}
              placeholder="Введите ёмкость"
              min="0"
            />
          </div>
        );

      case 'Замок':
        return (
          <>
            <div className={styles.formGroup}>
              <label>Пин-код (4 цифры)</label>
              <input
                type="password"
                name="pin"
                value={widgetData.pin}
                onChange={handleChange}
                maxLength="4"
                pattern="\d*"
                placeholder="Введите пин-код"
              />
            </div>
            <div className={styles.formGroup}>
              <label>Повторите пин-код</label>
              <input
                type="password"
                name="confirmPin"
                value={widgetData.confirmPin}
                onChange={handleChange}
                maxLength="4"
                pattern="\d*"
                placeholder="Повторите пин-код"
              />
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3>Добавление виджета {step === 2 && `- ${widgetData.type}`}</h3>
          <button className={styles.closeButton} onClick={onClose}>×</button>
        </div>
        
        <div className={styles.modalBody}>
          {step === 1 ? (
            <>
              <div className={styles.formGroup}>
                <label>Название виджета</label>
                <input
                  type="text"
                  name="name"
                  value={widgetData.name}
                  onChange={handleChange}
                  placeholder="Введите название"
                  maxLength="20"
                  autoFocus
                />
              </div>
              <div className={styles.formGroup}>
                <label>Тип виджета</label>
                <select
                  name="type"
                  value={widgetData.type}
                  onChange={handleChange}
                  className={styles.select}
                >
                  {widgetTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </>
          ) : (
            <>
              <div className={styles.widgetTypeInfo}>
                <strong>Название:</strong> {widgetData.name}
              </div>
              {renderTypeSpecificFields()}
            </>
          )}
        </div>
        
        <div className={styles.modalFooter}>
          {step === 1 ? (
            <>
              <button className={styles.secondaryButton} onClick={onClose}>
                Отмена
              </button>
              <button 
                className={styles.primaryButton}
                onClick={handleNext}
                disabled={!widgetData.name.trim()}
              >
                Далее
              </button>
            </>
          ) : (
            <>
              <button 
                className={styles.secondaryButton} 
                onClick={() => setStep(1)}
              >
                Назад
              </button>
              <button 
                className={styles.primaryButton}
                onClick={handleAdd}
              >
                Добавить
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddWidgetModal;