// outputNode.js

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';
import { NodeInput, NodeSelect } from './NodeComponents';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  return (
    <NodeWrapper
      title="Output"
      inputs={[{ id: `${id}-value` }]}
    >
      <NodeInput
        label="Name:"
        type="text"
        value={currName}
        onChange={(e) => setCurrName(e.target.value)}
      />
      <NodeSelect
        label="Type:"
        value={outputType}
        onChange={(e) => setOutputType(e.target.value)}
      >
        <option value="Text">Text</option>
        <option value="File">Image</option>
      </NodeSelect>
    </NodeWrapper>
  );
}
