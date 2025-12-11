// tokenizerNode.js
// A node that splits text into tokens/words

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';
import { NodeInput, NodeSelect } from './NodeComponents';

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
      <NodeSelect
        label="Method:"
        value={method}
        onChange={(e) => setMethod(e.target.value)}
      >
        <option value="whitespace">Whitespace</option>
        <option value="word">Word Boundaries</option>
        <option value="sentence">Sentences</option>
        <option value="character">Characters</option>
      </NodeSelect>
      <NodeInput
        label="Max Tokens:"
        type="number"
        value={maxTokens}
        onChange={(e) => setMaxTokens(e.target.value)}
        min="1"
        max="10000"
      />
    </NodeWrapper>
  );
};
