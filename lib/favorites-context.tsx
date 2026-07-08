'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react'

interface FavoritesContextType {
  favorites: number[]
  toggleFavorite: (code: number) => void
  isFavorite: (code: number) => boolean
}

const FavoritesContext = createContext<FavoritesContextType>({
  favorites: [],
  toggleFavorite: () => {},
  isFavorite: () => false,
})

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<number[]>([])

  // Read favorites from localStorage on client-side mount
  useEffect(() => {
    const saved = localStorage.getItem('favorite-http-codes')
    if (saved) {
      try {
        setFavorites(JSON.parse(saved))
      } catch (e) {
        console.error('Error parsing favorites from localStorage', e)
      }
    }
  }, [])

  const toggleFavorite = (code: number) => {
    setFavorites((prev) => {
      const next = prev.includes(code)
        ? prev.filter((c) => c !== code)
        : [...prev, code]
      localStorage.setItem('favorite-http-codes', JSON.stringify(next))
      return next
    })
  }

  const isFavorite = (code: number) => favorites.includes(code)

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  return useContext(FavoritesContext)
}
