import { useState, useEffect } from 'react';

export const useWidgets = (userId) => {
  const [widgets, setWidgets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Загрузка виджетов пользователя
  useEffect(() => {
    if (userId) {
      loadWidgets();
    }
  }, [userId]);

  const loadWidgets = async () => {
    try {
      setLoading(true);
      // Здесь будет запрос к API для загрузки виджетов
      const saved = localStorage.getItem(`widgets_${userId}`);
      if (saved) {
        setWidgets(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Ошибка загрузки виджетов:', error);
    } finally {
      setLoading(false);
    }
  };

  // Сохранение виджетов при изменении
  useEffect(() => {
    if (userId && widgets.length > 0) {
      localStorage.setItem(`widgets_${userId}`, JSON.stringify(widgets));
    }
  }, [widgets, userId]);

  const addWidget = (widgetData) => {
    setWidgets(prev => [...prev, widgetData]);
  };

  const removeWidget = (widgetId) => {
    setWidgets(prev => prev.filter(w => w.id !== widgetId));
  };

  const updateWidget = (widgetId, updates) => {
    setWidgets(prev => prev.map(w => 
      w.id === widgetId ? { ...w, ...updates } : w
    ));
  };

  return {
    widgets,
    loading,
    addWidget,
    removeWidget,
    updateWidget
  };
};