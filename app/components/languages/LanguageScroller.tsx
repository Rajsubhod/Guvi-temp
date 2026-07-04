import React, { useEffect, useRef, useState } from 'react'
import { type Language } from '~/data/courses'
import './LanguageScroller.css'

interface LanguageScollerProps {
  languages: Language[]
  selectedLanguage: string
  onSelectLanguage: (language: string) => void
}

function LanguageScroller({ languages, selectedLanguage, onSelectLanguage }: LanguageScollerProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  const checkArrowVisibility = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
      setShowLeftArrow(scrollLeft > 0)
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 250
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
      setTimeout(checkArrowVisibility, 300)
    }
  }

  useEffect(() => {
    checkArrowVisibility()
    const handleResize = () => checkArrowVisibility()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="language-scroller-wrapper">
      
        <button
          className="scroll-arrow scroll-arrow-left"
          onClick={() => scroll('left')}
          disabled={!showLeftArrow}
          aria-label="Scroll languages left"
        >
          ‹
        </button>
      
      <div
        className="language-scroller-container"
        ref={scrollContainerRef}
        onScroll={checkArrowVisibility}
      >
        {languages.map((language) => (
          <div
            key={language}
            className={`language-badge ${selectedLanguage === language ? 'selected' : ''}`}
            onClick={() => onSelectLanguage(language)}
          >
            {language}
          </div>
        ))}
      </div>
        <button
          className="scroll-arrow scroll-arrow-right"
          onClick={() => scroll('right')}
          disabled={!showRightArrow}
          aria-label="Scroll languages right"
        >
          ›
        </button>
    </div>
  )
}

export default LanguageScroller
