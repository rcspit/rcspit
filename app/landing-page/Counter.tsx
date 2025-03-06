"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView, useAnimation, type Variants } from "framer-motion"
import CountUp from "react-countup"

const CounterSection = () => {
  const controls = useAnimation()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    if (isInView && !hasAnimated) {
      controls.start("visible")
      setHasAnimated(true)
    }
  }, [isInView, controls, hasAnimated])

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  }

  const quoteVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1,
        delay: 0.5,
      },
    },
  }

  const lineVariants: Variants = {
    hidden: { width: "0%" },
    visible: (i: number) => ({
      width: "100%",
      transition: {
        duration: 0.8,
        delay: 0.2 + i * 0.1,
        ease: "easeOut",
      },
    }),
  }

  return (
    <section ref={ref} className="relative overflow-hidden">
      {/* Background with gradient and animated particles */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500">
       
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-12 text-white">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid gap-12 md:grid-cols-3"
        >
          {/* First Counter */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center justify-center space-y-4 rounded-2xl bg-white/10 p-8 backdrop-blur-sm"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-blue-400/20 blur-lg"></div>
              <motion.div
                className="relative text-6xl font-bold"
                >
                {hasAnimated && (
                  <CountUp
                    start={1990}
                    end={2012}
                    duration={3}
                    separator=","
                    className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent"
                  />
                )}
              </motion.div>
            </div>
            <h3 className="text-xl font-medium">Since We Started</h3>
          </motion.div>

          {/* Quote Section */}
          <motion.div
            variants={quoteVariants}
            className="flex flex-col items-center justify-center space-y-6 rounded-2xl bg-white/10 p-8 backdrop-blur-sm"
          >
            <div className="space-y-2 text-center">
              {[
                "The best way to",
                "find yourself is",
                "by losing yourself",
                "in service of others.",
                "Love is Service",
              ].map((line, i) => (
                <div key={i} className="overflow-hidden">
                  <motion.p custom={i} variants={itemVariants} className="text-lg font-light italic leading-relaxed">
                    {line}
                  </motion.p>
                  <motion.div
                    custom={i}
                    variants={lineVariants}
                    className="mx-auto mt-1 h-px w-0 bg-gradient-to-r from-transparent via-blue-200 to-transparent"
                  ></motion.div>
                </div>
              ))}
              <motion.p variants={itemVariants} className="mt-4 text-right text-sm font-medium">
                —Mahatma Gandhi
              </motion.p>
            </div>
          </motion.div>

          {/* Second Counter */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center justify-center space-y-4 rounded-2xl bg-white/10 p-8 backdrop-blur-sm"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-blue-400/20 blur-lg"></div>
              <motion.div
                className="relative text-6xl font-bold"
                 >
                {hasAnimated && (
                  <CountUp
                    start={0}
                    end={10000}
                    duration={3}
                    separator=","
                    className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent"
                  />
                )}
              </motion.div>
            </div>
            <h3 className="text-xl font-medium">Volunteers Engaged</h3>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default CounterSection