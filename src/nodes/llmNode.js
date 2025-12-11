// llmNode.js

import NodeWrapper from './NodeWrapper';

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
      <div style={{ color: '#666', fontSize: '12px', fontStyle: 'italic' }}>
        Language Model Node
      </div>
    </NodeWrapper>
  );
}
