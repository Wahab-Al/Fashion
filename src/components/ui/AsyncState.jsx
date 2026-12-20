/**
 * The loading / error / empty trio every product section hand-rolled
 * with slightly different markup. Renders children only when idle & ok.
 */
export default function AsyncState({ isLoading, error, isEmpty, loadingText = 'Loading…', emptyText, children }) {
  if (isLoading) return <p role="status" className="text-center">{loadingText}</p>
  if (error) return <p role="alert" className="text-center">{error}</p>
  if (isEmpty) return <p className="text-center">{emptyText}</p>
  return children
}
