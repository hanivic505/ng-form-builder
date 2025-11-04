import React from 'react';

const Toolbox = ({ addField }) => {
  const handleAddField = (fieldType) => {
    const newField = {
      id: Date.now(),
      type: fieldType,
      label: `New ${fieldType}`,
    };
    addField(newField);
  };

  return (
    <div>
      <h2>Toolbox</h2>
      <button onClick={() => handleAddField('Text Input')}>Add Text Input</button>
    </div>
  );
};

export default Toolbox;
