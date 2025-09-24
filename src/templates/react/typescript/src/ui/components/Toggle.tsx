import React, { InputHTMLAttributes } from 'react';
import './Toggle.css';

interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  description?: string;
}

const Toggle: React.FC<ToggleProps> = ({
  label,
  description,
  className = '',
  id,
  ...props
}) => {
  const toggleId = id || `toggle-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`toggle-container ${className}`}>
      <label htmlFor={toggleId} className="toggle-label">
        <input
          type="checkbox"
          id={toggleId}
          className="toggle-input"
          {...props}
        />
        <span className="toggle-slider"></span>
        {label && <span className="toggle-text">{label}</span>}
      </label>
      {description && <p className="toggle-description">{description}</p>}
    </div>
  );
};

export default Toggle;