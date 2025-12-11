// textNode.js

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';
import { NodeInput } from './NodeComponents';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  return (
    <NodeWrapper
      title="Text"
      outputs={[{ id: `${id}-output` }]}
    >
      <NodeInput
        label="Text:"
        type="text"
        value={currText}
        onChange={(e) => setCurrText(e.target.value)}
      />
    </NodeWrapper>
  );
}
