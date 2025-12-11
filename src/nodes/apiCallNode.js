// apiCallNode.js
// A node for making HTTP API calls

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';
import { NodeInput, NodeSelect } from './NodeComponents';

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
      <NodeSelect
        label="Method:"
        value={method}
        onChange={(e) => setMethod(e.target.value)}
      >
        <option value="GET">GET</option>
        <option value="POST">POST</option>
        <option value="PUT">PUT</option>
        <option value="DELETE">DELETE</option>
      </NodeSelect>
      <div className="mb-3">
        <label className="block text-xs font-medium text-slate-700 mb-1">
          Endpoint:
        </label>
        <input
          type="text"
          value={endpoint}
          onChange={(e) => setEndpoint(e.target.value)}
          placeholder="/api/endpoint"
          className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-md
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                     transition-all duration-150"
        />
      </div>
      <NodeInput
        label="Timeout (s):"
        type="number"
        value={timeout}
        onChange={(e) => setTimeout(e.target.value)}
        min="1"
        max="300"
      />
    </NodeWrapper>
  );
}
