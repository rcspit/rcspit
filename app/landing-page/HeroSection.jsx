'use client'

import { useEffect, useState } from "react"

const Button = ({ children, className, ...props }) => {
  return (
    <button
      className={`px-4 py-2 text-white font-semibold rounded-md transition-colors ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default function Hero () {
  const [text, setText] = useState("")
  const fullText = "Rotaract Club Of\nSardar Patel Institute Of Technology"
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setText(prev => prev + fullText[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, 50)
      return () => clearTimeout(timeout)
    }
  }, [currentIndex])

  const formatText = (text) => {
    const lines = text.split('\n')
    return lines.map((line, index) => (
      <span 
        key={index} 
        className={index === 0 ? 'font-normal' : 'font-bold'}
      >
        {line}
        {index < lines.length - 1 && <br />}
      </span>
    ))
  }

  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="relative h-full w-full">
            <img
              src={`/placeholder.svg?height=400&width=600`}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
      
      <div className="absolute inset-0 bg-black/60 bg-blue-900/10" />
      
      <div className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-8 whitespace-pre-line font-sans text-4xl tracking-tight text-white md:text-5xl lg:text-6xl">
          {formatText(text)}
          <span className="animate-pulse text-sky-300">|</span>
        </h1>
        <Button 
          className="bg-sky-500 hover:bg-sky-600 text-lg"
        >
          Learn More
        </Button>
      </div>
    </section>
  )
}