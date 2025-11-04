import React from 'react';

const FormPreview = ({ fields }) => {
  return (
    <div>
      <h2>Form Preview</h2>
      <form>
        {fields.map(field => (
          <div key={field.id}>
            <label htmlFor={field.id}>{field.label}</label>
            <input id={field.id} type="text" />
          </div>
        ))}
      </form>
    </div>
  );
};

export default FormPreview;
