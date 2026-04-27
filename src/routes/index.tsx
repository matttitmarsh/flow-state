import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: IndexPage,
})

function IndexPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">flow-state</h1>
      <p className="mt-2 text-[var(--color-text-subtle)]">
        Your daily journal is loading...
      </p>
    </div>
  )
}
