import { Rocket } from 'lucide-react'
import { Button } from '@/components/atoms/Button'

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">OMS Admin</h1>
      <Button>
        <Rocket size={16} /> Эхлэх
      </Button>
    </main>
  )
}
