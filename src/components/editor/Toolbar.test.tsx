import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Toolbar } from './Toolbar'
import type { Editor as TiptapEditor } from '@tiptap/react'

function makeMockEditor(): {
  editor: TiptapEditor
  mocks: {
    run: ReturnType<typeof vi.fn>
    toggleBold: ReturnType<typeof vi.fn>
    toggleItalic: ReturnType<typeof vi.fn>
    toggleBulletList: ReturnType<typeof vi.fn>
    toggleHeading: ReturnType<typeof vi.fn>
    focus: ReturnType<typeof vi.fn>
    chain: ReturnType<typeof vi.fn>
  }
} {
  const run = vi.fn()
  const toggleBold = vi.fn().mockReturnValue({ run })
  const toggleItalic = vi.fn().mockReturnValue({ run })
  const toggleBulletList = vi.fn().mockReturnValue({ run })
  const toggleHeading = vi.fn().mockReturnValue({ run })
  const focus = vi.fn().mockReturnValue({
    toggleBold,
    toggleItalic,
    toggleBulletList,
    toggleHeading,
  })
  const chain = vi.fn().mockReturnValue({ focus })

  return {
    editor: {
      chain,
      isActive: vi.fn().mockReturnValue(false),
    } as unknown as TiptapEditor,
    mocks: { run, toggleBold, toggleItalic, toggleBulletList, toggleHeading, focus, chain },
  }
}

describe('Toolbar', () => {
  it('renders all six formatting buttons', () => {
    const { editor } = makeMockEditor()
    render(<Toolbar editor={editor} />)
    expect(screen.getByRole('button', { name: 'Bold' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Italic' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Heading 1' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Heading 2' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Heading 3' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Bullet list' })).toBeInTheDocument()
  })

  it('calls toggleBold chain when Bold button clicked', async () => {
    const user = userEvent.setup()
    const { editor, mocks } = makeMockEditor()
    render(<Toolbar editor={editor} />)
    await user.click(screen.getByRole('button', { name: 'Bold' }))
    expect(mocks.toggleBold).toHaveBeenCalled()
    expect(mocks.run).toHaveBeenCalled()
  })

  it('calls toggleItalic chain when Italic button clicked', async () => {
    const user = userEvent.setup()
    const { editor, mocks } = makeMockEditor()
    render(<Toolbar editor={editor} />)
    await user.click(screen.getByRole('button', { name: 'Italic' }))
    expect(mocks.toggleItalic).toHaveBeenCalled()
    expect(mocks.run).toHaveBeenCalled()
  })

  it('calls toggleHeading with level 1 when H1 button clicked', async () => {
    const user = userEvent.setup()
    const { editor, mocks } = makeMockEditor()
    render(<Toolbar editor={editor} />)
    await user.click(screen.getByRole('button', { name: 'Heading 1' }))
    expect(mocks.toggleHeading).toHaveBeenCalledWith({ level: 1 })
    expect(mocks.run).toHaveBeenCalled()
  })

  it('calls toggleHeading with level 2 when H2 button clicked', async () => {
    const user = userEvent.setup()
    const { editor, mocks } = makeMockEditor()
    render(<Toolbar editor={editor} />)
    await user.click(screen.getByRole('button', { name: 'Heading 2' }))
    expect(mocks.toggleHeading).toHaveBeenCalledWith({ level: 2 })
    expect(mocks.run).toHaveBeenCalled()
  })

  it('calls toggleHeading with level 3 when H3 button clicked', async () => {
    const user = userEvent.setup()
    const { editor, mocks } = makeMockEditor()
    render(<Toolbar editor={editor} />)
    await user.click(screen.getByRole('button', { name: 'Heading 3' }))
    expect(mocks.toggleHeading).toHaveBeenCalledWith({ level: 3 })
    expect(mocks.run).toHaveBeenCalled()
  })

  it('calls toggleBulletList chain when Bullet list button clicked', async () => {
    const user = userEvent.setup()
    const { editor, mocks } = makeMockEditor()
    render(<Toolbar editor={editor} />)
    await user.click(screen.getByRole('button', { name: 'Bullet list' }))
    expect(mocks.toggleBulletList).toHaveBeenCalled()
    expect(mocks.run).toHaveBeenCalled()
  })

  it('reflects active state via aria-pressed', () => {
    const { editor } = makeMockEditor()
    ;(editor.isActive as ReturnType<typeof vi.fn>).mockImplementation(
      (name: string) => name === 'bold'
    )
    render(<Toolbar editor={editor} />)
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Italic' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('returns null when editor prop is null', () => {
    const { container } = render(<Toolbar editor={null} />)
    expect(container.firstChild).toBeNull()
  })
})
