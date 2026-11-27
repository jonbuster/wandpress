import * as React from 'react'

export type ToastVariant = 'default' | 'success' | 'warning' | 'error' | 'info'

export type ToastData = {
  id: string
  title?: string
  description?: string
  variant?: ToastVariant
  action?: { label: string; onClick: () => void }
  duration?: number
}

export const ToastContext = React.createContext<{
  toast: (data: Omit<ToastData, 'id'>) => void
} | null>(null)

export function useToast() {
  const ctx = React.useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastContextProvider')
  return ctx
}
