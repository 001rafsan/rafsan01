import React, { useEffect, useMemo, useRef, useState } from 'react'

interface SplitRevealProps {
  children: React.ReactNode
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span'
  className?: string
  style?: React.CSSProperties
  /** Leave undefined to play when scrolled into view, or control it yourself */
  play?: boolean
  delay?: number
  /** ms between letters */
  step?: number
}

const textOf = (node: React.ReactNode): string => {
  if (node === null || node === undefined || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) return textOf(node.props.children)
  return ''
}

const Unit: React.FC<{ i: number; children: React.ReactNode }> = ({ i, children }) => (
  <span className="rt-c" style={{ '--i': i } as React.CSSProperties}>
    {children}
  </span>
)

const split = (node: React.ReactNode, ctx: { i: number }): React.ReactNode => {
  if (node === null || node === undefined || typeof node === 'boolean') return node
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node)
      .split(/(\s+)/)
      .filter(Boolean)
      .map((part, k) =>
        /^\s+$/.test(part) ? (
          ' '
        ) : (
          <span className="rt-w" key={`${part}-${k}`}>
            {Array.from(part).map((ch, j) => (
              <Unit key={j} i={ctx.i++}>
                {ch}
              </Unit>
            ))}
          </span>
        )
      )
  }
  if (Array.isArray(node)) return React.Children.map(node, (n) => split(n, ctx))
  if (React.isValidElement<{ children?: React.ReactNode; className?: string }>(node)) {
    // Gradient / highlighted words and childless elements (dots) move as one unit
    const whole = node.props.children === undefined || /\brw-/.test(node.props.className || '')
    if (whole) {
      return (
        <span className="rt-w">
          <Unit i={ctx.i++}>{node}</Unit>
        </span>
      )
    }
    return React.cloneElement(node, {}, split(node.props.children, ctx))
  }
  return node
}

/** Letters rise out of a mask one after another (Lusion-style headline reveal). */
export const SplitReveal: React.FC<SplitRevealProps> = ({
  children,
  as: Tag = 'div',
  className = '',
  style,
  play,
  delay = 0,
  step = 14,
}) => {
  const ref = useRef<HTMLElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (play !== undefined) return
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -12% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [play])

  const inner = useMemo(() => split(children, { i: 0 }), [children])
  const on = play ?? seen

  return React.createElement(
    Tag,
    {
      ref,
      className: `rt ${on ? 'rt-in' : ''} ${className}`,
      style: { ...style, '--rt-d': `${delay}ms`, '--rt-s': `${step}ms` } as React.CSSProperties,
      ...(/^h\d$/.test(Tag) ? { 'aria-label': textOf(children) } : {}),
    },
    inner
  )
}
