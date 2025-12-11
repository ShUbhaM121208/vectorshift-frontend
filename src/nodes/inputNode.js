// inputNode.js

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';
import { NodeInput, NodeSelect } from './NodeComponents';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  return (
    <NodeWrapper
      title="Input"
      outputs={[{ id: `${id}-value` }]}
    >
      <NodeInput
        label="Name:"
        type="text"
        value={currName}
        onChange={(e) => setCurrName(e.target.value)}
      />
      <NodeSelect
        label="Type:"
        value={inputType}
        onChange={(e) => setInputType(e.target.value)}
      >
        <option value="Text">Text</option>
        <option value="File">File</option>
      </NodeSelect>
    </NodeWrapper>
  );
}
