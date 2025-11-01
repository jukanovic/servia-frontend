import React from 'react';
import styles from './Button.module.scss';

interface ButtonProps {
  label: string;
  onClick?: () => void;
  active?: boolean;
}

const Button: React.FC<ButtonProps> = ({ label, onClick, active = false }) => {
  return (
    <button
      type="button"
      className={`${styles.button} ${active ? styles.active : ''}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default Button;
