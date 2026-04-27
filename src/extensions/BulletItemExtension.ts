import { Node, mergeAttributes } from '@tiptap/core'
import { defaultMarkdownSerializer } from 'prosemirror-markdown'

export const BulletItemExtension = Node.create({
  name: 'bulletItem',

  content: 'paragraph block*',

  defining: true,

  parseHTML() {
    return [{ tag: 'li', context: 'bulletList/', priority: 100 }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['li', mergeAttributes(HTMLAttributes), 0]
  },

  addStorage() {
    return {
      markdown: {
        serialize: defaultMarkdownSerializer.nodes.list_item,
        parse: {
          // handled by markdown-it via the bulletList parent
        },
      },
    }
  },
})
