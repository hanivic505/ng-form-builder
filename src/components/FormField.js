import React from 'react';

const FormField = ({ field, editField, removeField }) => {
  const handleLabelChange = (e) => {
    editField(field.id, { ...field, label: e.target.value });
  };

  return (
    <div>
      <label>{field.type}</label>
      <input
        type="text"
        value={field.label}
        onChange={handleLabelChange}
      />
      <button onClick={() => removeField(field.id)}>Remove</button>
    </div>
  );
};

export default FormField;
