// promptNode.js
// A node for building AI prompts with template variables

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';
import { NodeTextarea, NodeLabel } from './NodeComponents';

export const PromptNode = ({ id, data }) => {
  const [promptTemplate, setPromptTemplate] = useState(
    data?.template || 'Write a story about {{topic}} in {{style}} style.'
  );

  return (
    <NodeWrapper
      title="Prompt Builder"
      icon="📝"
      inputs={[
        { id: `${id}-topic` },
        { id: `${id}-style` }
      ]}
      outputs={[{ id: `${id}-prompt` }]}
    >
      <NodeTextarea
        label="Template:"
        value={promptTemplate}
        onChange={(e) => setPromptTemplate(e.target.value)}
        rows={3}
        placeholder="Enter prompt template with {{variables}}"
      />
      <NodeLabel>
        Use {"{{variable}}"} syntax
      </NodeLabel>
    </NodeWrapper>
  );
};
