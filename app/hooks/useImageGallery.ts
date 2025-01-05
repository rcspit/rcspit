import { useState, useEffect } from 'react'

export const useImageGallery = (totalImages: number, displayedImages: number) => {
  const [images, setImages] = useState<string[]>([])
  const [randomIndex, setRandomIndex] = useState(0)

  useEffect(() => {
    // Simulate loading images from the public folder
    setImages(Array.from({ length: totalImages }, (_, i) => `/images/image${i + 1}.jpg`))
  }, [totalImages])

  useEffect(() => {
    const interval = setInterval(() => {
      setRandomIndex(Math.floor(Math.random() * displayedImages))
    }, 5000)

    return () => clearInterval(interval)
  }, [displayedImages])

  return { images, randomIndex }
}

