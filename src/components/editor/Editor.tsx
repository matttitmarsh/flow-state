import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Markdown, type MarkdownStorage } from 'tiptap-markdown'
import { BulletItemExtension } from '../../extensions/BulletItemExtension'
import { Toolbar } from './Toolbar'

export interface EditorProps {
  content: string
  onChange: (markdown: string) => void
}

export function Editor({ content, onChange }: EditorProps): JSX.Element | null {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bulletList: { itemTypeName: 'bulletItem' },
      }),
      BulletItemExtension,
      Markdown,
    ],
    content,
    onUpdate({ editor: e }) {
      onChange((e.storage.markdown as MarkdownStorage).getMarkdown())
    },
  })

  if (!editor) {
    return null
  }

  return (
    <div>
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  )
}
