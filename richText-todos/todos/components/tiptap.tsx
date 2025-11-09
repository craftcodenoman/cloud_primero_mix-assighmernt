'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'

const Tiptap = () => {
  const editor = useEditor({
    extensions: [StarterKit],
    content: '<p>Type ypur text here....</here></p>',
    // Don't render immediately on the server to avoid SSR issues
    immediatelyRender: true,
  })

  return <EditorContent editor={editor} />
}

export default Tiptap


