const styles = {
  Pay:  'bg-red-100 text-red-700 border border-red-200',
  Save: 'bg-blue-100 text-blue-700 border border-blue-200',
  Split:'bg-purple-100 text-purple-700 border border-purple-200',
}

function TypeBadge({ type }) {
  return (
    <span className={`
      inline-flex items-center px-2 py-0.5
      rounded-full text-xs font-medium
      ${styles[type] ?? styles.Pay}
    `}>
      {type}
    </span>
  )
}

export default TypeBadge