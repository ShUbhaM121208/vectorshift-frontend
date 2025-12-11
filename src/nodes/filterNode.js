// filterNode.js
// A node that filters data based on conditions

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';
import { NodeInput, NodeSelect } from './NodeComponents';

export const FilterNode = ({ id, data }) => {
  const [filterType, setFilterType] = useState(data?.filterType || 'contains');
  const [filterValue, setFilterValue] = useState(data?.filterValue || '');

  return (
    <NodeWrapper
      title="Filter"
      icon="🔍"
      inputs={[{ id: `${id}-input` }]}
      outputs={[{ id: `${id}-output` }]}
    >
      <NodeSelect
        label="Condition:"
        value={filterType}
        onChange={(e) => setFilterType(e.target.value)}
      >
        <option value="contains">Contains</option>
        <option value="equals">Equals</option>
        <option value="startsWith">Starts With</option>
        <option value="endsWith">Ends With</option>
      </NodeSelect>
      <NodeInput
        label="Value:"
        type="text"
        value={filterValue}
        onChange={(e) => setFilterValue(e.target.value)}
        placeholder="Filter value..."
      />
    </NodeWrapper>
  );
};
