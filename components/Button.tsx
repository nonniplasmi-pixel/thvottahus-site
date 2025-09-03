
import * as React from 'react'
export function Button({ className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`inline-flex items-center rounded-2xl px-5 py-3 text-sm font-semibold bg-brand-600 text-white shadow-soft hover:bg-brand-700 active:translate-y-px transition ${className}`}
      {...props}
    />
  )
}
