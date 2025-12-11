// promptNode.js
// A node for building AI prompts with template variables

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';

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
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500' }}>
          Template:
        </label>
        <textarea
          value={promptTemplate}
          onChange={(e) => setPromptTemplate(e.target.value)}
          rows={3}
          style={{
            width: '100%',
            padding: '6px 8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '12px',
            fontFamily: 'monospace',
            resize: 'vertical'
          }}
          placeholder="Enter prompt template with {{variables}}"
        />
      </div>
      <div style={{ fontSize: '11px', color: '#666', marginTop: '8px', fontStyle: 'italic' }}>
        Use {"{{variable}}"} syntax
      </div>
    </NodeWrapper>
  );
};
