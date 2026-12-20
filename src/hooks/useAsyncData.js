import { useEffect, useState } from 'react'
import { isAbortError } from '@/services/httpClient'

/**
 * Runs an async fetcher with AbortController plumbing and exposes
 * { data, isLoading, error }. Replaces the same useEffect boilerplate
 * that was copy-pasted into the product list, item page and search page.
 *
 * @param {(signal: AbortSignal) => Promise<any>} fetcher
 * @param {unknown[]} deps
 */
export function useAsyncData(fetcher, deps = []) {
  const [state, setState] = useState({ data: null, isLoading: true, error: '' })

  useEffect(() => {
    const controller = new AbortController()
    setState((prev) => ({ ...prev, isLoading: true, error: '' }))

    fetcher(controller.signal)
      .then((data) => setState({ data, isLoading: false, error: '' }))
      .catch((err) => {
        if (!isAbortError(err)) {
          setState({ data: null, isLoading: false, error: err?.message || 'Unable to load data.' })
        }
      })

    return () => controller.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return state
}
