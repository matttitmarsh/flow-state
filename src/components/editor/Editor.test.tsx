import { describe, it, expect, vi } from 'vitest'
import { render, fireEvent, act } from '@testing-library/react'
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

  it('renders initial markdown content in the editor', () => {
    render(<Editor content="Hello world" onChange={vi.fn()} />)
    const editable = document.querySelector('[contenteditable]')
    expect(editable?.textContent).toContain('Hello world')
  })

  it('calls onChange with markdown containing the typed text', async () => {
    const onChange = vi.fn()
    render(<Editor content="" onChange={onChange} />)
    const editable = document.querySelector('[contenteditable]')
    if (!editable) throw new Error('No contenteditable found')
    await act(async () => {
      fireEvent.input(editable, {
        target: { innerHTML: '<p>new text</p>' },
      })
    })
    expect(onChange).toHaveBeenCalled()
    const lastCall = onChange.mock.calls[onChange.mock.calls.length - 1]
    expect(lastCall[0]).toContain('new text')
  })
})
