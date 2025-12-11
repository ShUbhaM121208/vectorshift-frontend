// draggableNode.js

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className={`
          ${type}
          min-w-[90px] h-16 flex items-center justify-center flex-col
          rounded-lg bg-gradient-to-br from-primary-600 to-primary-700
          cursor-grab active:cursor-grabbing
          shadow-md hover:shadow-lg
          transition-all duration-200
          hover:scale-105 hover:from-primary-500 hover:to-primary-600
          border border-primary-500/20
        `}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        draggable
      >
          <span className="text-white text-sm font-medium select-none">{label}</span>
      </div>
    );
};  