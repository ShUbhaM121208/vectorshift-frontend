// conditionalNode.js
// A node that routes data based on a condition (if/else logic)

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';
import { NodeSelect, NodeLabel } from './NodeComponents';

export const ConditionalNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'isEmpty');

  return (
    <NodeWrapper
      title="Conditional"
      icon="🔀"
      inputs={[{ id: `${id}-input` }]}
      outputs={[
        { id: `${id}-true` },
        { id: `${id}-false` }
      ]}
    >
      <NodeSelect
        label="Condition:"
        value={condition}
        onChange={(e) => setCondition(e.target.value)}
      >
        <option value="isEmpty">Is Empty</option>
        <option value="isNotEmpty">Is Not Empty</option>
        <option value="isNumber">Is Number</option>
        <option value="isText">Is Text</option>
      </NodeSelect>
      <NodeLabel>
        <div className="mb-1">✓ True output (top)</div>
        <div>✗ False output (bottom)</div>
      </NodeLabel>
    </NodeWrapper>
  );
}
