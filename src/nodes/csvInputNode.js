// csvInputNode.js
// A node for reading and parsing CSV files

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';
import { NodeInput, NodeCheckbox } from './NodeComponents';

export const CSVInputNode = ({ id, data }) => {
  const [fileName, setFileName] = useState(data?.fileName || 'data.csv');
  const [hasHeader, setHasHeader] = useState(data?.hasHeader !== false);
  const [delimiter, setDelimiter] = useState(data?.delimiter || ',');

  return (
    <NodeWrapper
      title="CSV Input"
      icon="📊"
      outputs={[{ id: `${id}-data` }]}
      className="min-w-[240px]"
    >
      <NodeInput
        label="File Name:"
        type="text"
        value={fileName}
        onChange={(e) => setFileName(e.target.value)}
        placeholder="data.csv"
      />
      <NodeInput
        label="Delimiter:"
        type="text"
        value={delimiter}
        onChange={(e) => setDelimiter(e.target.value)}
        maxLength="1"
      />
      <NodeCheckbox
        label="First row is header"
        checked={hasHeader}
        onChange={(e) => setHasHeader(e.target.checked)}
      />
    </NodeWrapper>
  );
};
