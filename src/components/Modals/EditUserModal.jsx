import React, { useState, useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { validateName, validatePhone } from '../../utils/validators';
import styles from './Modals.module.css';

const EditUserModal = ({ onClose }) => {
  const { user, updateUser } = useContext(AuthContext);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      setIsLoading(true);
      try {
        // Здесь будет запрос к API для проверки уникальности телефона
        await updateUser(formData);
        onClose();
      } catch (error) {
        setErrors({ phone: 'Этот номер телефона уже используется' });
      } finally {
        setIsLoading(false);
      }
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3>Изменение данных</h3>
          <button className={styles.closeButton} onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className={styles.modalBody}>
            <div className={styles.formGroup}>
              <label>Фамилия</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className={errors.lastName ? styles.error : ''}
                maxLength={15}
                required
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
                required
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
              <label>Номер телефона</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+7XXXXXXXXXX"
                className={errors.phone ? styles.error : ''}
                required
              />
              {errors.phone && <span className={styles.errorMessage}>{errors.phone}</span>}
            </div>
          </div>
          
          <div className={styles.modalFooter}>
            <button 
              type="button" 
              className={styles.secondaryButton} 
              onClick={onClose}
              disabled={isLoading}
            >
              Отмена
            </button>
            <button 
              type="submit" 
              className={styles.primaryButton}
              disabled={isLoading}
            >
              {isLoading ? 'Сохранение...' : 'Сохранить'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditUserModal;