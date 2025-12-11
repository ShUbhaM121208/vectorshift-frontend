// submit.js

export const SubmitButton = () => {
    return (
        <div className="flex items-center justify-center p-4 bg-gradient-to-br from-slate-50 to-slate-100 border-t border-slate-200">
            <button 
                type="submit"
                className="
                    px-8 py-3 rounded-lg font-semibold text-sm
                    bg-gradient-to-r from-primary-600 to-primary-700
                    text-white shadow-lg
                    hover:from-primary-500 hover:to-primary-600
                    hover:shadow-xl hover:scale-105
                    active:scale-95
                    transition-all duration-200
                    focus:outline-none focus:ring-4 focus:ring-primary-300
                "
            >
                Submit Pipeline
            </button>
        </div>
    );
}
