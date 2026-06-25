'use client'
import { useEffect, useState } from 'react'
import { FaArrowUp } from 'react-icons/fa'

export default function ScrollProgressBar() {
  const [scrollTop, setScrollTop] = useState(0)
  const [showArrow, setShowArrow] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const scrolled = (winScroll / height) * 100
      setScrollTop(scrolled)
      
      // Show arrow when scrolled more than 20% of the page
      setShowArrow(winScroll > window.innerHeight * 0.2)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <>
      {/* Progress Bar */}
      <div
        className="fixed left-0 h-1 bg-[#FE543D] transition-all duration-500 ease-in-out z-[40]
                   top-[160px] md:top-[100px] sm:top-[100px] xs:top-[100px] xl:top-[108px] 2xl:top-[112px] 3xl:top-[162px] rounded-r-full"
        style={{ width: `${scrollTop}%` }}
      />
      
      {/* Scroll-to-top arrow */}
      {showArrow && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-[#FE543D] rounded-full flex items-center justify-center 
                    text-white shadow-lg hover:bg-[#e04a38] transition-colors duration-300 z-[39]"
          aria-label="Scroll to top"
        >
          <FaArrowUp className="text-lg" />
        </button>
      )}
    </>
  )
}