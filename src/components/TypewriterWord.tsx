import React, { useEffect, useState } from 'react'

interface TypewriterWordProps {
  words: string[]
  theme?: 'light' | 'dark'
  className?: string
}

export const TypewriterWord: React.FC<TypewriterWordProps> = ({
  words,
  theme = 'light',
  className = '',
}) => {
  const [wordIdx, setWordIdx] = useState(0)
  const [displayed, setDisplayed] = useState(words[0] || '')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    setWordIdx(0)
    setDisplayed(words[0] || '')
    setIsDeleting(false)
  }, [words])

  useEffect(() => {
    const currentWord = words[wordIdx % words.length] || ''
    let timer: ReturnType<typeof setTimeout>

    if (!isDeleting && displayed === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), 2200)
    } else if (isDeleting && displayed === '') {
      setIsDeleting(false)
      setWordIdx((i) => (i + 1) % words.length)
    } else {
      const speed = isDeleting ? 48 : 88
      timer = setTimeout(() => {
        const nextLen = displayed.length + (isDeleting ? -1 : 1)
        setDisplayed(currentWord.slice(0, nextLen))
      }, speed)
    }

    return () => clearTimeout(timer)
  }, [displayed, isDeleting, wordIdx, words])

  const isLight = theme === 'light'
  const hasTrailingDot = displayed.endsWith('.')
  const textWithoutDot = hasTrailingDot ? displayed.slice(0, -1) : displayed

  return (
    <span className={`rw-wrap ${isLight ? 'rw-hl-light' : 'rw-hl-dark'} ${className}`}>
      <span className={isLight ? 'rw-grad-light' : 'text-[#c084fc]'}>
        {textWithoutDot || (!hasTrailingDot ? '\u00A0' : '')}
      </span>
      {hasTrailingDot && (
        <span
          className="inline-block rounded-full ml-[0.07em] align-baseline shrink-0"
          style={{
            width: '0.18em',
            height: '0.18em',
            backgroundColor: isLight ? '#7c3aed' : '#c084fc',
          }}
          aria-hidden="true"
        />
      )}
      <span
        className="rw-caret"
        style={{ backgroundColor: isLight ? '#7c3aed' : '#c084fc' }}
        aria-hidden="true"
      />
    </span>
  )
}
