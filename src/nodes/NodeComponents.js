// Shared styled form components for nodes
// Provides consistent Tailwind styling across all form inputs

export const NodeInput = ({ label, ...props }) => (
  <div className="mb-3">
    {label && (
      <label className="block text-xs font-medium text-slate-700 mb-1">
        {label}
      </label>
    )}
    <input
      {...props}
      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md
                 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                 transition-all duration-150"
    />
  </div>
);

export const NodeSelect = ({ label, children, ...props }) => (
  <div className="mb-3">
    {label && (
      <label className="block text-xs font-medium text-slate-700 mb-1">
        {label}
      </label>
    )}
    <select
      {...props}
      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white
                 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                 transition-all duration-150 cursor-pointer"
    >
      {children}
    </select>
  </div>
);

export const NodeTextarea = ({ label, ...props }) => (
  <div className="mb-3">
    {label && (
      <label className="block text-xs font-medium text-slate-700 mb-1">
        {label}
      </label>
    )}
    <textarea
      {...props}
      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md font-mono
                 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                 transition-all duration-150 resize-y"
    />
  </div>
);

export const NodeCheckbox = ({ label, ...props }) => (
  <label className="flex items-center text-xs text-slate-700 cursor-pointer hover:text-slate-900">
    <input
      type="checkbox"
      {...props}
      className="mr-2 w-4 h-4 text-primary-600 border-slate-300 rounded
                 focus:ring-2 focus:ring-primary-500 cursor-pointer"
    />
    <span>{label}</span>
  </label>
);

export const NodeLabel = ({ children }) => (
  <div className="text-xs text-slate-500 italic mt-2">
    {children}
  </div>
);
