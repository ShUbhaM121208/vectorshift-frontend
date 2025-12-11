// apiCallNode.js
// A node for making HTTP API calls

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';

export const APICallNode = ({ id, data }) => {
  const [method, setMethod] = useState(data?.method || 'GET');
  const [endpoint, setEndpoint] = useState(data?.endpoint || '/api/data');
  const [timeout, setTimeout] = useState(data?.timeout || '30');

  return (
    <NodeWrapper
      title="API Call"
      icon="🌐"
      inputs={[
        { id: `${id}-url` },
        { id: `${id}-body` }
      ]}
      outputs={[
        { id: `${id}-response` },
        { id: `${id}-error` }
      ]}
    >
      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500' }}>
          Method:
        </label>
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          style={{
            width: '100%',
            padding: '6px 8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '13px',
            backgroundColor: '#fff'
          }}
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500' }}>
          Endpoint:
        </label>
        <input
          type="text"
          value={endpoint}
          onChange={(e) => setEndpoint(e.target.value)}
          style={{
            width: '100%',
            padding: '6px 8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '12px',
            fontFamily: 'monospace'
          }}
          placeholder="/api/endpoint"
        />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500' }}>
          Timeout (s):
        </label>
        <input
          type="number"
          value={timeout}
          onChange={(e) => setTimeout(e.target.value)}
          style={{
            width: '100%',
            padding: '6px 8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '13px'
          }}
          min="1"
          max="300"
        />
      </div>
    </NodeWrapper>
  );
};
