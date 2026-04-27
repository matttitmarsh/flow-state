import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { Editor } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
import { Markdown, type MarkdownStorage } from 'tiptap-markdown'
import { BulletItemExtension } from './BulletItemExtension'

function createTestEditor(): Editor {
  return new Editor({
    extensions: [
      StarterKit.configure({
        bulletList: { itemTypeName: 'bulletItem' },
        listItem: false,
        orderedList: false,
      }),
      BulletItemExtension,
      Markdown,
    ],
    content: '',
  })
}

function roundTrip(editor: Editor, input: string): string {
  editor.commands.setContent(input)
  return (editor.storage.markdown as MarkdownStorage).getMarkdown().trim()
}

describe('BulletItemExtension markdown round-trips', () => {
  let editor: Editor

  beforeEach(() => {
    editor = createTestEditor()
  })

  afterEach(() => {
    editor.destroy()
  })

  it('round-trips bold text', () => {
    expect(roundTrip(editor, '**hello**')).toBe('**hello**')
  })

  it('round-trips italic text', () => {
    expect(roundTrip(editor, '*hello*')).toBe('*hello*')
  })

  it('round-trips H1 heading', () => {
    expect(roundTrip(editor, '# Heading')).toBe('# Heading')
  })

  it('round-trips H2 heading', () => {
    expect(roundTrip(editor, '## Heading')).toBe('## Heading')
  })

  it('round-trips H3 heading', () => {
    expect(roundTrip(editor, '### Heading')).toBe('### Heading')
  })

  it('round-trips a bullet list', () => {
    const input = '- item one\n- item two'
    expect(roundTrip(editor, input)).toBe(input)
  })
})
