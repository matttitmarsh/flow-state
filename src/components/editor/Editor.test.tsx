import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Editor } from './Editor'

describe('Editor', () => {
  it('mounts without throwing', () => {
    expect(() =>
      render(<Editor content="" onChange={vi.fn()} />)
    ).not.toThrow()
  })

  it('renders a contenteditable element', () => {
    render(<Editor content="" onChange={vi.fn()} />)
    const editable = document.querySelector('[contenteditable]')
    expect(editable).toBeInTheDocument()
  })

  it('accepts initial markdown content without throwing', () => {
    expect(() =>
      render(<Editor content="# Hello" onChange={vi.fn()} />)
    ).not.toThrow()
    expect(document.querySelector('[contenteditable]')).toBeInTheDocument()
  })
})
