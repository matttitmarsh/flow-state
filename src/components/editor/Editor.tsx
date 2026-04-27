import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Markdown, type MarkdownStorage } from 'tiptap-markdown'
import { ErrorBoundary } from 'react-error-boundary'
import { BulletItemExtension } from '../../extensions/BulletItemExtension'
import { Toolbar } from './Toolbar'

export interface EditorProps {
  content: string
  onChange: (markdown: string) => void
}

export function Editor({ content, onChange }: EditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bulletList: { itemTypeName: 'bulletItem' },
        listItem: false,
        orderedList: false,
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
    return (
      <div aria-busy="true" aria-label="Editor loading" className="flex flex-col w-full min-h-0 animate-pulse">
        <div className="h-8 bg-gray-100 rounded mb-2" />
        <div className="flex-1 bg-gray-50 rounded" />
      </div>
    )
  }

  return (
    <ErrorBoundary fallback={<div role="alert">Editor failed to load.</div>}>
      <div className="flex flex-col w-full min-h-0">
        <Toolbar editor={editor} />
        <EditorContent editor={editor} className="flex-1" />
      </div>
    </ErrorBoundary>
  )
}
