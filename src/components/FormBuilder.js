import React, { useState } from 'react';
import Toolbox from './Toolbox';
import FormField from './FormField';
import FormPreview from './FormPreview';

const FormBuilder = () => {
  const [fields, setFields] = useState([]);

  const addField = (newField) => {
    setFields([...fields, newField]);
  };

  const editField = (id, updatedField) => {
    setFields(fields.map(field => (field.id === id ? updatedField : field)));
  };

  const removeField = (id) => {
    setFields(fields.filter(field => field.id !== id));
  };

  return (
    <div>
      <h1>Form Builder</h1>
      <Toolbox addField={addField} />
      {fields.map(field => (
        <FormField
          key={field.id}
          field={field}
          editField={editField}
          removeField={removeField}
        />
      ))}
      <FormPreview fields={fields} />
    </div>
  );
};

export default FormBuilder;
