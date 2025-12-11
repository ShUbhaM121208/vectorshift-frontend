// tokenizerNode.js
// A node that splits text into tokens/words

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';

export const TokenizerNode = ({ id, data }) => {
  const [method, setMethod] = useState(data?.method || 'whitespace');
  const [maxTokens, setMaxTokens] = useState(data?.maxTokens || '100');

  return (
    <NodeWrapper
      title="Tokenizer"
      icon="🔤"
      inputs={[{ id: `${id}-text` }]}
      outputs={[{ id: `${id}-tokens` }]}
    >
      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500' }}>
          Method:
        </label>
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          style={{
            width: '100%',
            padding: '6px 8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '13px',
            backgroundColor: '#fff'
          }}
        >
          <option value="whitespace">Whitespace</option>
          <option value="word">Word Boundaries</option>
          <option value="sentence">Sentences</option>
          <option value="character">Characters</option>
        </select>
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500' }}>
          Max Tokens:
        </label>
        <input
          type="number"
          value={maxTokens}
          onChange={(e) => setMaxTokens(e.target.value)}
          style={{
            width: '100%',
            padding: '6px 8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '13px'
          }}
          min="1"
          max="10000"
        />
      </div>
    </NodeWrapper>
  );
};
