// splitNode.js
// A node that splits one input into multiple outputs

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';
import { NodeInput, NodeLabel } from './NodeComponents';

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
      <NodeInput
        label="Delimiter:"
        type="text"
        value={delimiter}
        onChange={(e) => setDelimiter(e.target.value)}
        placeholder=","
      />
      <NodeLabel>
        Splits into 3 outputs
      </NodeLabel>
    </NodeWrapper>
  );
};
