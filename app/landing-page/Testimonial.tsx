/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef } from "react";
import { useTheme } from "next-themes";
import { useInView } from "framer-motion";
import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionWrapper from "../hoc/SectionWrapper";

const testimonials: {
  comment: string;
  author: string;
}[] = [
  {
    comment:
      "To me RC has not just been a club, but more of a family where I have grown so much.",
    author: "Harsh Bhatt",
  },
  {
    comment: "The best I could&apos;ve ever asked for. Always with me through ups and downs. We carry each other and always have each other&apos;s backs. Love forever. GO RC🫶🏾",
    author: "Aaron M.",
  },
  {
    comment: "RC is my first love. The people, the atmosphere, the whole culture of RC is just something else can describe in a paragraph",
    author: "Rishi Sharma",
  },
  {
    comment: "Giving back to the community by donations drives and other initiatives fills you heart with joy RC is just not a comitee it’s family 🫶💗",
    author: "Tanay K.",
  },
  {
    comment:
      "RC represents a family that trusts and believes in you, even when you struggle to trust yourself.",
    author: "Ria T.",
  },
  {
    comment: "RC is the one committee which brings smiles to everyone and that feeling is what one works for.",
    author: "Vishal R.",
  },
  {
    comment: "It&apos;s given me the confidence to connect with incredible people and build bonds that feel like family",
    author: "Sakshi J.",
  },
  {
    comment: "It&apos;s given me the confidence to connect with incredible people and build bonds that feel like family",
    author: "Sakshi J.",
  },
  {
    comment: "It&apos;s given me the confidence to connect with incredible people and build bonds that feel like family",
    author: "Sakshi J.",
  },
];

function Testimonial({
  comment,
  author,
  className,
}: {
  comment: string;
  author: string;
  className?: string;
}) {
  const divRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(divRef, {
    once: true,
  });
  return (
    <div
      ref={divRef}
      key={`${isInView}-${author}`}
      className={cn(
        "flex h-fit w-fit max-w-sm flex-shrink-0 transform gap-2 rounded-xl border-2 border-cyan-100 bg-[conic-gradient(at_bottom_right,_var(--tw-gradient-stops))] from-emerald-50 via-cyan-300 to-white p-3 text-sm transition-all duration-1000 ease-in-out animate-in hover:scale-105",
        className,
      )}
    >
      <div className="flex-1">
        {comment}
        {/* <div className="mt-2 font-semibold">{author}</div> */}
      </div>
      <Quote strokeWidth={1.2} className="size-10 flex-shrink-0 opacity-20 dark:opacity-10 text-blue-400" />
    </div>
  );
}

const Testimonials = () => {
  const { theme } = useTheme();
  const lineColor = theme === "dark" ? "#ffffff12" : "#444cf710";

  return (
    <div id="testimonials" className="bg-gradient-to-b from-sky-50 to-sky-300">
    <div
      className="relative flex flex-col gap-2 overflow-hidden px-4 py-16 "
      style={{
        backgroundImage: `linear-gradient(${lineColor} 1px, transparent 1px), linear-gradient(to right, ${lineColor} 1px, transparent 1px)`,
        backgroundSize: "80px 30px",
      }}
    >
      <div className="absolute inset-0 left-1/2 z-0 h-[200%] w-3/4 -translate-x-1/2 rounded-full bg-gradient-to-b from-background to-transparent mix-blend-screen blur-3xl dark:mix-blend-darken" />
      <img src="/images/bg-light.png" className="absolute z-0 top-48 right-0 transform -translate-x-1/2 -translate-y-1/2 size-48 opacity-65 hover:scale-75 transition ease-in-out duration-300 hover:rotate-45" />
      <img src="/images/bg.png" className="absolute z-0 -bottom-40 left-56 transform -translate-x-1/2 -translate-y-1/2 size-98 opacity-45 hover:scale-75 transition ease-in-out duration-300 hover:-rotate-45" />
      <h3 className="mb-10 text-center text-3xl font-bold leading-none z-30 text-blue-500 text-foreground md:text-4xl lg:text-5xl">
        Wall <span className="italic">of</span> Love
      </h3>
      <div className="relative mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-4">
        {testimonials.map(({ comment, author }, index) => (
          <Testimonial
            className={cn({
              "slide-in-from-right-full": index % 2 === 0,
              "slide-in-from-left-full": index % 2 !== 0,
            })}
            key={index}
            comment={comment}
            author={author}
          />
        ))}
      </div>
    </div>
    </div>
  );
}

export default SectionWrapper(Testimonials, "testimonials");