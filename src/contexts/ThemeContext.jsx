import React, { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Проверяем сохраненную тему или системные настройки
  const [isDarkTheme, setIsDarkTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    // Если нет сохраненной темы, используем системные настройки
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    // Сохраняем тему в localStorage
    localStorage.setItem('theme', isDarkTheme ? 'dark' : 'light');
    
    // Применяем тему к корневому элементу
    if (isDarkTheme) {
      document.documentElement.setAttribute('data-theme', 'dark');
      // Также добавляем класс для обратной совместимости
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
    
    // Принудительно обновляем CSS переменные
    document.documentElement.style.setProperty('--bg-primary', isDarkTheme ? '#2A2A2A' : '#F0F1F5');
    document.documentElement.style.setProperty('--bg-secondary', isDarkTheme ? '#474747' : '#FFFFFF');
  }, [isDarkTheme]);

  const toggleTheme = () => {
    setIsDarkTheme(prev => !prev);
  };

  return (
    <ThemeContext.Provider value={{ isDarkTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};