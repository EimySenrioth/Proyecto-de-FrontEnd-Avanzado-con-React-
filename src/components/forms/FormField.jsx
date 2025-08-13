import React from 'react';

const FormField = ({ 
  label, 
  name, 
  type = 'text', 
  register,
  error, 
  placeholder,
  required = false,
  maxLength,
  rows,
  icon: Icon,
  ...props 
}) => {
  const baseInputClasses = `w-full px-4 py-3 border rounded-lg transition-all duration-200 ${
    error 
      ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
      : 'border-gray-300 focus:ring-pink-500 focus:border-transparent'
  }`;

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {Icon && <Icon className="w-4 h-4 inline mr-1" />}
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      {type === 'textarea' ? (
        <textarea
          {...register(name)}
          rows={rows || 3}
          className={baseInputClasses}
          placeholder={placeholder}
          {...props}
        />
      ) : (
        <input
          type={type}
          {...register(name)}
          className={baseInputClasses}
          placeholder={placeholder}
          maxLength={maxLength}
          {...props}
        />
      )}
      
      {error && (
        <p className="text-red-500 text-sm mt-1 flex items-center">
          <span className="mr-1">⚠️</span>
          {error.message}
        </p>
      )}
    </div>
  );
};

export default FormField;