import { Editor as TiptapEditor } from '@tiptap/react'

export interface ToolbarProps {
  editor: TiptapEditor | null
}

export function Toolbar({ editor }: ToolbarProps) {
  if (!editor) {
    return null
  }

  return (
    <div role="toolbar" aria-label="Formatting toolbar" className="flex gap-1 p-1 border-b border-gray-200">
      <button
        type="button"
        aria-label="Bold"
        aria-pressed={editor.isActive('bold')}
        onClick={() => editor.chain().focus().toggleBold().run()}
        className="px-2 py-1 text-sm rounded hover:bg-gray-100 aria-pressed:bg-gray-200 aria-pressed:font-semibold"
      >
        B
      </button>
      <button
        type="button"
        aria-label="Italic"
        aria-pressed={editor.isActive('italic')}
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className="px-2 py-1 text-sm rounded hover:bg-gray-100 aria-pressed:bg-gray-200 aria-pressed:font-semibold"
      >
        I
      </button>
      <button
        type="button"
        aria-label="Heading 1"
        aria-pressed={editor.isActive('heading', { level: 1 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className="px-2 py-1 text-sm rounded hover:bg-gray-100 aria-pressed:bg-gray-200 aria-pressed:font-semibold"
      >
        H1
      </button>
      <button
        type="button"
        aria-label="Heading 2"
        aria-pressed={editor.isActive('heading', { level: 2 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className="px-2 py-1 text-sm rounded hover:bg-gray-100 aria-pressed:bg-gray-200 aria-pressed:font-semibold"
      >
        H2
      </button>
      <button
        type="button"
        aria-label="Heading 3"
        aria-pressed={editor.isActive('heading', { level: 3 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        className="px-2 py-1 text-sm rounded hover:bg-gray-100 aria-pressed:bg-gray-200 aria-pressed:font-semibold"
      >
        H3
      </button>
      <button
        type="button"
        aria-label="Bullet list"
        aria-pressed={editor.isActive('bulletList')}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className="px-2 py-1 text-sm rounded hover:bg-gray-100 aria-pressed:bg-gray-200 aria-pressed:font-semibold"
      >
        List
      </button>
    </div>
  )
}
