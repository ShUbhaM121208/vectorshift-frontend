// csvInputNode.js
// A node for reading and parsing CSV files

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';

export const CSVInputNode = ({ id, data }) => {
  const [fileName, setFileName] = useState(data?.fileName || 'data.csv');
  const [hasHeader, setHasHeader] = useState(data?.hasHeader !== false);
  const [delimiter, setDelimiter] = useState(data?.delimiter || ',');

  return (
    <NodeWrapper
      title="CSV Input"
      icon="📊"
      outputs={[{ id: `${id}-data` }]}
      style={{ minWidth: '240px' }}
    >
      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500' }}>
          File Name:
        </label>
        <input
          type="text"
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
          style={{
            width: '100%',
            padding: '6px 8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '13px'
          }}
          placeholder="data.csv"
        />
      </div>
      <div style={{ marginBottom: '10px' }}>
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
          maxLength="1"
        />
      </div>
      <label style={{ 
        display: 'flex', 
        alignItems: 'center', 
        fontSize: '12px',
        cursor: 'pointer'
      }}>
        <input
          type="checkbox"
          checked={hasHeader}
          onChange={(e) => setHasHeader(e.target.checked)}
          style={{ marginRight: '6px' }}
        />
        First row is header
      </label>
    </NodeWrapper>
  );
};
