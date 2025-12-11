// loggerNode.js
// A node for logging data with different severity levels

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';

export const LoggerNode = ({ id, data }) => {
  const [logLevel, setLogLevel] = useState(data?.logLevel || 'info');
  const [includeTimestamp, setIncludeTimestamp] = useState(data?.includeTimestamp !== false);

  return (
    <NodeWrapper
      title="Logger"
      icon="📋"
      inputs={[{ id: `${id}-message` }]}
      outputs={[{ id: `${id}-logged` }]}
    >
      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500' }}>
          Log Level:
        </label>
        <select
          value={logLevel}
          onChange={(e) => setLogLevel(e.target.value)}
          style={{
            width: '100%',
            padding: '6px 8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '13px',
            backgroundColor: '#fff'
          }}
        >
          <option value="debug">🔍 Debug</option>
          <option value="info">ℹ️ Info</option>
          <option value="warning">⚠️ Warning</option>
          <option value="error">❌ Error</option>
        </select>
      </div>
      <label style={{ 
        display: 'flex', 
        alignItems: 'center', 
        fontSize: '12px',
        cursor: 'pointer'
      }}>
        <input
          type="checkbox"
          checked={includeTimestamp}
          onChange={(e) => setIncludeTimestamp(e.target.checked)}
          style={{ marginRight: '6px' }}
        />
        Include timestamp
      </label>
    </NodeWrapper>
  );
};
