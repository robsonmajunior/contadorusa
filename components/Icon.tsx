
import React from 'react';

interface IconProps {
  name: string;
  className?: string;
  filled?: boolean;
}

const Icon: React.FC<IconProps> = ({ name, className = '', filled = false }) => {
  const finalClassName = `material-symbols-outlined ${filled ? 'filled' : ''} ${className}`;
  return <span className={finalClassName}>{name}</span>;
};

export default Icon;
