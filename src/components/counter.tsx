import { useCount } from "@/hooks/use-count"
import { Button } from "./ui/button"

export default function Counter() {
  const { count, incrementCount, decrementCount } = useCount()
  return (
    <div className="flex w-full items-center justify-center gap-4 rounded-lg border p-4 sm:max-w-md">
      <Button onClick={incrementCount}>Increment Count</Button>
      <p>{count}</p>
      <Button onClick={decrementCount}>Decrement Count</Button>
    </div>
  )
}
