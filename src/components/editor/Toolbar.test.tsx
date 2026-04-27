import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Toolbar } from './Toolbar'
import type { Editor as TiptapEditor } from '@tiptap/react'

function makeMockEditor(): TiptapEditor {
  const run = vi.fn()
  const toggleBold = vi.fn(() => ({ run }))
  const toggleItalic = vi.fn(() => ({ run }))
  const toggleBulletList = vi.fn(() => ({ run }))
  const toggleHeading = vi.fn(() => ({ run }))
  const focus = vi.fn(() => ({
    toggleBold,
    toggleItalic,
    toggleBulletList,
    toggleHeading,
  }))
  const chain = vi.fn(() => ({ focus }))

  return {
    chain,
    isActive: vi.fn().mockReturnValue(false),
  } as unknown as TiptapEditor
}

describe('Toolbar', () => {
  it('renders all six formatting buttons', () => {
    render(<Toolbar editor={makeMockEditor()} />)
    expect(screen.getByRole('button', { name: 'Bold' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Italic' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Heading 1' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Heading 2' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Heading 3' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Bullet list' })).toBeInTheDocument()
  })

  it('calls toggleBold chain when Bold button clicked', async () => {
    const user = userEvent.setup()
    const editor = makeMockEditor()
    render(<Toolbar editor={editor} />)
    await user.click(screen.getByRole('button', { name: 'Bold' }))
    expect(editor.chain).toHaveBeenCalled()
  })

  it('calls toggleItalic chain when Italic button clicked', async () => {
    const user = userEvent.setup()
    const editor = makeMockEditor()
    render(<Toolbar editor={editor} />)
    await user.click(screen.getByRole('button', { name: 'Italic' }))
    expect(editor.chain).toHaveBeenCalled()
  })

  it('returns null when editor prop is null', () => {
    const { container } = render(<Toolbar editor={null} />)
    expect(container.firstChild).toBeNull()
  })
})
