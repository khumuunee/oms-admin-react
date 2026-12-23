import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Home } from 'lucide-react'
import { Button } from '@oms/ui/atoms/Button'
import { buttonClasses } from '@oms/ui/lib/styles'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200 sm:p-12">
        <p className="text-6xl font-bold tracking-tight text-slate-300 sm:text-7xl">404</p>
        <h1 className="mt-4 text-2xl font-semibold text-slate-900">Хуудас олдсонгүй</h1>
        <p className="mt-2 text-sm text-slate-500">
          Таны хайсан хуудас олдсонгүй эсвэл түр алдаа гарлаа. Хаягаа шалгаад дахин оролдоно уу.
        </p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
          <Button variant="soft" onClick={() => navigate(-1)}>
            <ArrowLeft className="size-4" />
            Буцах
          </Button>
          <Link to="/" className={`${buttonClasses('primary', 'md')} gap-2`}>
            <Home className="size-4" />
            Нүүр хуудас руу буцах
          </Link>
        </div>
      </div>
    </main>
  )
}
