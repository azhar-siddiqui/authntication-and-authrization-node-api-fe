import { useCallback, useEffect, useState } from "react"

function initializedCount() {
  const savedCount = localStorage.getItem("count")
  return savedCount ? Number(savedCount) : 0
}

export function useCount() {
  const [count, setCount] = useState(initializedCount)

  const incrementCount = useCallback(() => {
    setCount((prev) => prev + 1)
  }, [])

  const decrementCount = useCallback(() => {
    setCount((prev) => prev - 1)
  }, [])

  useEffect(() => {
    localStorage.setItem("count", count.toString())
  }, [count])

  return { count, incrementCount, decrementCount }
}
