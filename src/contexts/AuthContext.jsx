import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

// Моковые данные пользователей для тестирования
const MOCK_USERS = [
  {
    id: 1,
    login: 'test',
    password: 'Test123',
    lastName: 'Иванов',
    firstName: 'Иван',
    middleName: 'Иванович',
    phone: '+79991234567',
    individualKey: 'KEY123',
    registeredAt: '2024-01-01T00:00:00.000Z'
  }
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Проверяем сохраненную сессию при загрузке
    const savedUser = localStorage.getItem('user');
    const savedToken = localStorage.getItem('token');
    
    if (savedUser && savedToken) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Ошибка при загрузке пользователя:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (login, password) => {
    try {
      // Имитация запроса к API
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Поиск пользователя в моковых данных
      const foundUser = MOCK_USERS.find(u => u.login === login && u.password === password);
      
      if (foundUser) {
        const { password, ...userWithoutPassword } = foundUser;
        
        // Сохраняем в localStorage
        localStorage.setItem('token', 'mock-token-' + Date.now());
        localStorage.setItem('user', JSON.stringify(userWithoutPassword));
        
        setUser(userWithoutPassword);
        setIsAuthenticated(true);
        
        return { success: true };
      } else {
        return { success: false, error: 'Неверный логин или пароль' };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Ошибка при входе' };
    }
  };

  const register = async (userData) => {
    try {
      // Имитация запроса к API
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Проверяем уникальность логина
      if (MOCK_USERS.some(u => u.login === userData.login)) {
        return { success: false, error: 'Логин уже занят' };
      }
      
      // Проверяем уникальность телефона
      if (MOCK_USERS.some(u => u.phone === userData.phone)) {
        return { success: false, error: 'телефон уже зарегистрирован' };
      }
      
      // Проверяем уникальность ключа
      if (MOCK_USERS.some(u => u.individualKey === userData.individualKey)) {
        return { success: false, error: 'ключ уже используется' };
      }
      
      // Создаем нового пользователя
      const newUser = {
        id: MOCK_USERS.length + 1,
        ...userData,
        registeredAt: new Date().toISOString()
      };
      
      // Удаляем пароль перед сохранением в state
      const { password, ...userWithoutPassword } = newUser;
      
      // Добавляем в моковые данные (в реальном приложении здесь будет запрос к API)
      MOCK_USERS.push(newUser);
      
      // Сохраняем в localStorage
      localStorage.setItem('token', 'mock-token-' + Date.now());
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      
      setUser(userWithoutPassword);
      setIsAuthenticated(true);
      
      return { success: true };
    } catch (error) {
      console.error('Register error:', error);
      return { success: false, error: 'Ошибка при регистрации' };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateUser = async (userData) => {
    try {
      // Имитация запроса к API
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Проверяем уникальность телефона (исключая текущего пользователя)
      const phoneExists = MOCK_USERS.some(u => 
        u.phone === userData.phone && u.id !== user?.id
      );
      
      if (phoneExists) {
        return { success: false, error: 'телефон уже используется' };
      }
      
      // Обновляем данные пользователя
      const updatedUser = { ...user, ...userData };
      
      // Обновляем в моковых данных
      const userIndex = MOCK_USERS.findIndex(u => u.id === user?.id);
      if (userIndex !== -1) {
        MOCK_USERS[userIndex] = { ...MOCK_USERS[userIndex], ...userData };
      }
      
      // Сохраняем в localStorage
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      setUser(updatedUser);
      
      return { success: true };
    } catch (error) {
      console.error('Update user error:', error);
      return { success: false, error: 'Ошибка при обновлении данных' };
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      loading,
      login,
      register,
      logout,
      updateUser
    }}>
      {children}
    </AuthContext.Provider>
  );
};