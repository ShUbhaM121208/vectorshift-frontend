// splitNode.js
// A node that splits one input into multiple outputs

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';

export const SplitNode = ({ id, data }) => {
  const [delimiter, setDelimiter] = useState(data?.delimiter || ',');

  return (
    <NodeWrapper
      title="Split"
      icon="✂️"
      inputs={[{ id: `${id}-input` }]}
      outputs={[
        { id: `${id}-output1` },
        { id: `${id}-output2` },
        { id: `${id}-output3` }
      ]}
    >
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500' }}>
          Delimiter:
        </label>
        <input 
          type="text" 
          value={delimiter} 
          onChange={(e) => setDelimiter(e.target.value)}
          style={{ 
            width: '100%', 
            padding: '6px 8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '13px'
          }}
          placeholder=","
        />
      </div>
      <div style={{ fontSize: '11px', color: '#666', marginTop: '10px', fontStyle: 'italic' }}>
        Splits into 3 outputs
      </div>
    </NodeWrapper>
  );
};
