import React, { useState, useContext } from 'react';
import UserInfoModal from '../Modals/UserInfoModal';
import EditUserModal from '../Modals/EditUserModal';
import { AuthContext } from '../../contexts/AuthContext';
import styles from './Header.module.css';

const Header = ({ onNavigate, currentPage }) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showUserInfo, setShowUserInfo] = useState(false);
  const [showEditUser, setShowEditUser] = useState(false);
  const { user, isAuthenticated, logout } = useContext(AuthContext);

  const handleNavigation = (page) => {
    onNavigate(page);
    setShowUserMenu(false);
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    onNavigate('login');
  };

  // Если пользователь не авторизован, показываем упрощенный хедер
  if (!isAuthenticated) {
    return (
      <header className={styles.header}>
        <div className={styles.logo}>УмныйДом</div>
        <div className={styles.rightSection}>
          <button className={styles.iconButton}>
            <span role="img" aria-label="подсказки">💡</span>
          </button>
          <button className={styles.iconButton}>
            <span role="img" aria-label="письма">✉️</span>
          </button>
          <button className={styles.iconButton}>
            <span role="img" aria-label="уведомления">🔔</span>
          </button>
          <button 
            className={styles.loginButton}
            onClick={() => handleNavigation('login')}
          >
            Войти
          </button>
        </div>
      </header>
    );
  }

  // Если пользователь авторизован
  return (
    <>
      <header className={styles.header}>
        <div className={styles.logo}>УмныйДом</div>
        
        <div className={styles.rightSection}>
          <button className={styles.iconButton}>
            <span role="img" aria-label="подсказки">💡</span>
          </button>
          <button className={styles.iconButton}>
            <span role="img" aria-label="письма">✉️</span>
            <span className={styles.badge}>3</span>
          </button>
          <button className={styles.iconButton}>
            <span role="img" aria-label="уведомления">🔔</span>
            <span className={styles.badge}>5</span>
          </button>
          
          <div className={styles.userMenuContainer}>
            <button 
              className={styles.userButton}
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              <span className={styles.username}>{user?.login || 'Пользователь'}</span>
              <span className={`${styles.arrow} ${showUserMenu ? styles.arrowUp : ''}`}>▼</span>
            </button>
            
            {showUserMenu && (
              <div className={styles.userMenu}>
                <button onClick={() => { 
                  setShowUserInfo(true); 
                  setShowUserMenu(false); 
                }}>
                  Информация о пользователе
                </button>
                <button onClick={() => { 
                  setShowEditUser(true); 
                  setShowUserMenu(false); 
                }}>
                  Изменить данные
                </button>
                <button onClick={handleLogout} className={styles.logoutButton}>
                  Выйти
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {showUserInfo && <UserInfoModal onClose={() => setShowUserInfo(false)} />}
      {showEditUser && <UserInfoModal onClose={() => setShowEditUser(false)} isEditMode={true} />}
    </>
  );
};

export default Header;