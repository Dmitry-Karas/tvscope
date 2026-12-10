import { ShowsSection } from '@/components/ShowsSection'

const SHOW_COUNT = 20

function App() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <h1 className="font-heading text-2xl font-semibold">tvscope</h1>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <ShowsSection count={SHOW_COUNT} />
      </main>
    </div>
  )
}

export default App
