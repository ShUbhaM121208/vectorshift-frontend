// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div style={{ padding: '10px' }}>
            <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='filter' label='Filter' />
                <DraggableNode type='transform' label='Transform' />
                <DraggableNode type='merge' label='Merge' />
                <DraggableNode type='split' label='Split' />
                <DraggableNode type='conditional' label='Conditional' />
                <DraggableNode type='prompt' label='Prompt' />
                <DraggableNode type='tokenizer' label='Tokenizer' />
                <DraggableNode type='csvInput' label='CSV Input' />
                <DraggableNode type='logger' label='Logger' />
                <DraggableNode type='apiCall' label='API Call' />
            </div>
        </div>
    );
};
