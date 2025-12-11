// textNode.js

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <NodeWrapper
      title="Text"
      outputs={[{ id: `${id}-output` }]}
    >
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500' }}>
          Text:
        </label>
        <input 
          type="text" 
          value={currText} 
          onChange={handleTextChange}
          style={{ 
            width: '100%', 
            padding: '6px 8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '13px'
          }}
        />
      </div>
    </NodeWrapper>
  );
}
