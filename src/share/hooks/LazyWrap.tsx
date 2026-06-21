import { Suspense, type JSX } from "react"

export const LazyWrap = (Comp: React.LazyExoticComponent<React.ComponentType>) => {
  return (
    <Suspense fallback={<div>加载中...</div>}>
      <Comp />
    </Suspense>
  )
}