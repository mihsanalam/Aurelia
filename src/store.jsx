import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { findProduct } from './data.js'

const STORAGE_KEY = 'aurelia-bag-v1'

const CartContext = createContext(null)

const readStored = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw === null) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item) => item && findProduct(item.slug))
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStored)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage unavailable, cart stays in memory */
    }
  }, [items])

  const value = useMemo(() => {
    const lines = items
      .map((item) => {
        const product = findProduct(item.slug)
        if (!product) return null
        return { ...item, product, total: product.priceValue * item.qty }
      })
      .filter(Boolean)

    const count = lines.reduce((sum, line) => sum + line.qty, 0)
    const subtotal = lines.reduce((sum, line) => sum + line.total, 0)
    const isEmpty = count === 0

    const add = (slug, qty = 1) => {
      setItems((current) => {
        const existing = current.find((item) => item.slug === slug)
        if (existing) {
          return current.map((item) =>
            item.slug === slug ? { ...item, qty: Math.min(item.qty + qty, 9) } : item
          )
        }
        return [...current, { slug, qty: Math.min(Math.max(qty, 1), 9) }]
      })
    }

    const setQty = (slug, qty) => {
      const next = Math.max(1, Math.min(Number(qty) || 1, 9))
      setItems((current) =>
        current.map((item) => (item.slug === slug ? { ...item, qty: next } : item))
      )
    }

    const remove = (slug) => {
      setItems((current) => current.filter((item) => item.slug !== slug))
    }

    const clear = () => setItems([])

    return { items, lines, count, subtotal, isEmpty, add, setQty, remove, clear }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
