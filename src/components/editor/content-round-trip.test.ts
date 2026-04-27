import { describe, it, expect, afterEach } from 'vitest'
import { Editor } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
import { Markdown, type MarkdownStorage } from 'tiptap-markdown'
import { BulletItemExtension } from '../../extensions/BulletItemExtension'

function createEditor(): Editor {
  return new Editor({
    extensions: [
      StarterKit.configure({ bulletList: { itemTypeName: 'bulletItem' }, listItem: false, orderedList: false }),
      BulletItemExtension,
      Markdown,
    ],
    content: '',
  })
}

function getMarkdown(editor: Editor): string {
  return (editor.storage.markdown as MarkdownStorage).getMarkdown().trim()
}

describe('Content round-trip — plain text', () => {
  let editor: Editor

  afterEach(() => {
    editor.destroy()
  })

  it('preserves a simple paragraph without mangling', () => {
    editor = createEditor()
    editor.commands.setContent('Hello world')
    expect(getMarkdown(editor)).toBe('Hello world')
  })

  it('serialises a bullet list to markdown list syntax', () => {
    editor = createEditor()
    editor.commands.setContent('- item one\n- item two')
    const md = getMarkdown(editor)
    expect(md).toContain('- item one')
    expect(md).toContain('- item two')
  })

  it('preserves multiline plain text as separate paragraphs', () => {
    editor = createEditor()
    editor.commands.setContent({
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [{ type: 'text', text: 'First paragraph' }],
        },
        {
          type: 'paragraph',
          content: [{ type: 'text', text: 'Second paragraph' }],
        },
      ],
    })
    const md = getMarkdown(editor)
    expect(md).toContain('First paragraph')
    expect(md).toContain('Second paragraph')
  })
})
