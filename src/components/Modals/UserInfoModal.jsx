import React, { useContext, useState } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { validateName, validatePhone, formatPhone } from '../../utils/validators';
import styles from './Modals.module.css';

const UserInfoModal = ({ onClose, isEditMode = false }) => {
  const { user, updateUser } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(isEditMode);
  const [formData, setFormData] = useState({
    lastName: user?.lastName || '',
    firstName: user?.firstName || '',
    middleName: user?.middleName || '',
    phone: user?.phone || ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!validateName(formData.lastName)) {
      newErrors.lastName = 'Фамилия должна содержать только буквы (макс. 15)';
    }
    if (!validateName(formData.firstName)) {
      newErrors.firstName = 'Имя должно содержать только буквы (макс. 15)';
    }
    if (formData.middleName && !validateName(formData.middleName)) {
      newErrors.middleName = 'Отчество должно содержать только буквы (макс. 15)';
    }
    if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Телефон должен быть в формате +7 или 8 и содержать 11 цифр';
    }

    return newErrors;
  };

  const handleSave = async () => {
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      setIsLoading(true);
      try {
        const formattedPhone = formatPhone(formData.phone);
        const result = await updateUser({
          ...formData,
          phone: formattedPhone
        });
        
        if (result.success) {
          setIsEditing(false);
        } else {
          setErrors({ phone: 'Этот номер телефона уже используется' });
        }
      } catch (error) {
        setErrors({ general: 'Ошибка при сохранении' });
      } finally {
        setIsLoading(false);
      }
    } else {
      setErrors(newErrors);
    }
  };

  if (isEditing) {
    return (
      <div className={styles.modalOverlay} onClick={onClose}>
        <div className={styles.modal} onClick={e => e.stopPropagation()}>
          <div className={styles.modalHeader}>
            <h3>Редактирование профиля</h3>
            <button className={styles.closeButton} onClick={onClose}>×</button>
          </div>
          
          <div className={styles.modalBody}>
            {errors.general && <div className={styles.errorMessage}>{errors.general}</div>}
            
            <div className={styles.formGroup}>
              <label>Фамилия</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className={errors.lastName ? styles.error : ''}
                maxLength={15}
              />
              {errors.lastName && <span className={styles.errorMessage}>{errors.lastName}</span>}
            </div>

            <div className={styles.formGroup}>
              <label>Имя</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className={errors.firstName ? styles.error : ''}
                maxLength={15}
              />
              {errors.firstName && <span className={styles.errorMessage}>{errors.firstName}</span>}
            </div>

            <div className={styles.formGroup}>
              <label>Отчество</label>
              <input
                type="text"
                name="middleName"
                value={formData.middleName}
                onChange={handleChange}
                className={errors.middleName ? styles.error : ''}
                maxLength={15}
              />
              {errors.middleName && <span className={styles.errorMessage}>{errors.middleName}</span>}
            </div>

            <div className={styles.formGroup}>
              <label>Телефон</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+7XXXXXXXXXX"
                className={errors.phone ? styles.error : ''}
              />
              {errors.phone && <span className={styles.errorMessage}>{errors.phone}</span>}
            </div>
          </div>
          
          <div className={styles.modalFooter}>
            <button 
              className={styles.secondaryButton} 
              onClick={() => setIsEditing(false)}
              disabled={isLoading}
            >
              Отмена
            </button>
            <button 
              className={styles.primaryButton}
              onClick={handleSave}
              disabled={isLoading}
            >
              {isLoading ? 'Сохранение...' : 'Сохранить'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Режим просмотра
  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3>Информация о пользователе</h3>
          <button className={styles.closeButton} onClick={onClose}>×</button>
        </div>
        
        <div className={styles.modalBody}>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Фамилия:</span>
            <span className={styles.infoValue}>{user?.lastName || '—'}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Имя:</span>
            <span className={styles.infoValue}>{user?.firstName || '—'}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Отчество:</span>
            <span className={styles.infoValue}>{user?.middleName || '—'}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Логин:</span>
            <span className={styles.infoValue}>{user?.login || '—'}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Телефон:</span>
            <span className={styles.infoValue}>{user?.phone || '—'}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Индивидуальный ключ:</span>
            <span className={styles.infoValue}>{user?.individualKey || '—'}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Дата регистрации:</span>
            <span className={styles.infoValue}>
              {user?.registeredAt ? new Date(user.registeredAt).toLocaleDateString('ru-RU') : '—'}
            </span>
          </div>
        </div>
        
        <div className={styles.modalFooter}>
          <button 
            className={styles.secondaryButton} 
            onClick={() => setIsEditing(true)}
          >
            Редактировать
          </button>
          <button className={styles.primaryButton} onClick={onClose}>
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserInfoModal;