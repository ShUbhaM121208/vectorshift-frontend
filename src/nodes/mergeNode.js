// mergeNode.js
// A node that merges multiple inputs into one output

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';
import { NodeInput, NodeLabel } from './NodeComponents';

export const MergeNode = ({ id, data }) => {
  const [separator, setSeparator] = useState(data?.separator || ' ');

  return (
    <NodeWrapper
      title="Merge"
      icon="🔗"
      inputs={[
        { id: `${id}-input1` },
        { id: `${id}-input2` },
        { id: `${id}-input3` }
      ]}
      outputs={[{ id: `${id}-output` }]}
    >
      <NodeInput
        label="Separator:"
        type="text"
        value={separator}
        onChange={(e) => setSeparator(e.target.value)}
        placeholder="..."
      />
      <NodeLabel>
        Combines 3 inputs
      </NodeLabel>
    </NodeWrapper>
  );
};
