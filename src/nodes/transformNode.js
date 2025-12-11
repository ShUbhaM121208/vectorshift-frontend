// transformNode.js
// A node that transforms data (uppercase, lowercase, etc.)

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';
import { NodeSelect } from './NodeComponents';

export const TransformNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'uppercase');

  return (
    <NodeWrapper
      title="Transform"
      icon="🔄"
      inputs={[{ id: `${id}-input` }]}
      outputs={[{ id: `${id}-output` }]}
    >
      <NodeSelect
        label="Operation:"
        value={operation}
        onChange={(e) => setOperation(e.target.value)}
      >
        <option value="uppercase">UPPERCASE</option>
        <option value="lowercase">lowercase</option>
        <option value="capitalize">Capitalize</option>
        <option value="reverse">Reverse</option>
        <option value="trim">Trim Whitespace</option>
      </NodeSelect>
    </NodeWrapper>
  );
};
