"use client";
import React, { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import MenuBar from "./menu-bar";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import Paragraph from "@tiptap/extension-paragraph";
import Heading from "@tiptap/extension-heading";

type Props = {
  content?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  onEnter?: () => void;
};

export default function RichTextEditor({
  content = "",
  onChange,
  placeholder,
  onEnter,
}: Props) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Paragraph,
      Heading.configure({
        levels: [1, 2, 3],
      }),
      Highlight,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
    ],
    content,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      onChange && onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          "min-h-[150px] border rounded-md bg-slate-200 py-2 px-3 focus:outline-none placeholder:text-gray-500 prose prose-sm max-w-none",
        placeholder: placeholder || "Start writing...",
      },
      handleKeyDown: (view, event) => {
        if (event.key !== "Enter") return false;
        event.preventDefault();
        if(event.shiftKey) {
          editor?.chain().focus().insertContent("<br>").run();
          return true;
        }
        if (onEnter) {
          onEnter();
          return true;
        }
        return false;
      },
    },
  });

  // Keep editor in sync when parent `content` changes
  useEffect(() => {
    if (!editor) return;
    if (content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  // Cleanup editor on unmount
  useEffect(() => {
    return () => editor?.destroy();
  }, [editor]);

  return (
    <div>
      <MenuBar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}
