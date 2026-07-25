import { CUTOFFS } from '../../../constants'

function CutoffSelector({ cutoff, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-gray-600">Cutoff:</span>
      <div className="flex bg-gray-100 rounded-lg p-1 gap-1">
        {Object.values(CUTOFFS).map((c) => (
          <button
            key={c}
            onClick={() => onChange(c)}
            className={`
              px-4 py-1.5 rounded-md text-sm font-medium transition-all
              ${cutoff === c
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
              }
            `}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}

export default CutoffSelector