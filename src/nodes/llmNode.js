// llmNode.js

import NodeWrapper from './NodeWrapper';
import { NodeLabel } from './NodeComponents';

export const LLMNode = ({ id, data }) => {
  return (
    <NodeWrapper
      title="LLM"
      inputs={[
        { id: `${id}-system` },
        { id: `${id}-prompt` }
      ]}
      outputs={[
        { id: `${id}-response` }
      ]}
    >
      <NodeLabel>
        Language Model Node
      </NodeLabel>
    </NodeWrapper>
  );
}
