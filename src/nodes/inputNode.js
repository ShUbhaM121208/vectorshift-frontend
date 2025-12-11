// inputNode.js

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  return (
    <NodeWrapper
      title="Input"
      outputs={[{ id: `${id}-value` }]}
    >
      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500' }}>
          Name:
        </label>
        <input 
          type="text" 
          value={currName} 
          onChange={handleNameChange}
          style={{ 
            width: '100%', 
            padding: '6px 8px', 
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '13px'
          }}
        />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500' }}>
          Type:
        </label>
        <select 
          value={inputType} 
          onChange={handleTypeChange}
          style={{ 
            width: '100%', 
            padding: '6px 8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '13px',
            backgroundColor: '#fff'
          }}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </div>
    </NodeWrapper>
  );
}
