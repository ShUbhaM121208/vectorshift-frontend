// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
    return (
        <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 border-b border-slate-200">
            <h3 className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wide">Node Library</h3>
            <div className="flex flex-wrap gap-3">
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
