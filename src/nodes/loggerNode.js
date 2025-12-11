// loggerNode.js
// A node for logging data with different severity levels

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';
import { NodeSelect, NodeCheckbox } from './NodeComponents';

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
      <NodeSelect
        label="Log Level:"
        value={logLevel}
        onChange={(e) => setLogLevel(e.target.value)}
      >
        <option value="debug">🔍 Debug</option>
        <option value="info">ℹ️ Info</option>
        <option value="warning">⚠️ Warning</option>
        <option value="error">❌ Error</option>
      </NodeSelect>
      <NodeCheckbox
        label="Include timestamp"
        checked={includeTimestamp}
        onChange={(e) => setIncludeTimestamp(e.target.checked)}
      />
    </NodeWrapper>
  );
};
