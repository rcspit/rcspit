import { useState, useEffect } from 'react'

export const useImageGallery = (totalImages: number, displayedImages: number) => {
  const [images, setImages] = useState<string[]>([])
  const [randomIndex, setRandomIndex] = useState<number>(-1)

  useEffect(() => {
    const imageUrls = Array.from({ length: totalImages }, (_, i) => `/placeholder.svg?height=400&width=600&text=Image${i + 1}`)
    setImages(imageUrls)
  }, [totalImages])

  useEffect(() => {
    const interval = setInterval(() => {
      setRandomIndex(Math.floor(Math.random() * displayedImages))
    }, 3000)

    return () => clearInterval(interval)
  }, [displayedImages])

  return { images, randomIndex }
}

