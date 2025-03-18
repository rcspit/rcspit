import { useState, useEffect } from 'react'

export const useImageGallery = (totalImages: number, displayedImages: number) => {
  const [images, setImages] = useState<string[]>([])
  const [randomIndex, setRandomIndex] = useState(0)

  const eventImages = [
    '/event-trek.jpg',
    '/event-art.jpg',
    '/event-aiml.jpg',
    '/event-beach.jpg',
    '/event-dayout.jpg', 
    '/event-hack.jpg',
    '/event-movie.jpg',
    '/event-mun.jpg',
    '/event-pad.jpg',
    '/event-prom.jpg',
    '/event-tribute.jpg',
    '/event-tribute1.jpg',
    '/event-tribute2.jpg',
    '/event-umeed.jpg',
    '/event-trek.jpg',
    '/event-art.jpg',
    '/event-aiml.jpg',
    '/event-beach.jpg',
    '/event-dayout.jpg', 
    '/event-hack.jpg',
    '/event-movie.jpg',
    '/event-mun.jpg',
    '/event-pad.jpg',
    '/event-prom.jpg',
    '/event-tribute.jpg',
    '/event-tribute1.jpg',
    '/event-tribute2.jpg',
    '/event-umeed.jpg',
  ]

  useEffect(() => {
    setImages(eventImages.slice(0, totalImages))
  }, [totalImages])

  useEffect(() => {
    const interval = setInterval(() => {
      setRandomIndex(Math.floor(Math.random() * displayedImages))
    }, 5000)

    return () => clearInterval(interval)
  }, [displayedImages])

  return { images, randomIndex }
}