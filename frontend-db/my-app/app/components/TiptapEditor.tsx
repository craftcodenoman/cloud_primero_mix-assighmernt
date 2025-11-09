// "use client";

// import { useEditor, EditorContent } from '@tiptap/react';
// import StarterKit from '@tiptap/starter-kit';
// import Placeholder from '@tiptap/extension-placeholder';
// import TextAlign from '@tiptap/extension-text-align';
// import Underline from '@tiptap/extension-underline';
// import { TextStyle } from '@tiptap/extension-text-style';
// import Color from '@tiptap/extension-color';
// import Highlight from '@tiptap/extension-highlight';
// import { FaBold, FaItalic, FaUnderline, FaStrikethrough, FaList, FaListOl, FaAlignLeft, FaAlignCenter, FaAlignRight, FaAlignJustify, FaHighlighter, FaPalette } from 'react-icons/fa';

// interface TiptapEditorProps {
//   content?: string;
//   onChange?: (content: string) => void;
//   placeholder?: string;
//   className?: string;
// }

// export default function TiptapEditor({ 
//   content = '', 
//   onChange, 
//   placeholder = 'Start writing...',
//   className = ''
// }: TiptapEditorProps) {
//   const editor = useEditor({
//     extensions: [
//       StarterKit,
//       Placeholder.configure({
//         placeholder,
//       }),
//       TextAlign.configure({
//         types: ['heading', 'paragraph'],
//       }),
//       Underline,
//       TextStyle,
//       Color,
//       Highlight.configure({
//         multicolor: true,
//       }),
//     ],
//     content,
//     immediatelyRender: false,
//     onUpdate: ({ editor }) => {
//       if (onChange) {
//         onChange(editor.getHTML());
//       }
//     },
//   });

//   if (!editor) {
//     return null;
//   }

//   const colors = [
//     '#000000', '#374151', '#6B7280', '#9CA3AF', '#D1D5DB', '#FFFFFF',
//     '#EF4444', '#F97316', '#F59E0B', '#EAB308', '#84CC16', '#22C55E',
//     '#10B981', '#14B8A6', '#06B6D4', '#0EA5E9', '#3B82F6', '#6366F1',
//     '#8B5CF6', '#A855F7', '#D946EF', '#EC4899', '#F43F5E'
//   ];

//   const highlightColors = [
//     '#FEF3C7', '#FDE68A', '#FCD34D', '#F59E0B', '#FEF2F2', '#FECACA',
//     '#F87171', '#FEF2F2', '#DBEAFE', '#93C5FD', '#60A5FA', '#DCFCE7',
//     '#86EFAC', '#4ADE80', '#F0FDF4', '#ECFDF5', '#F0FDFA', '#CCFBF1',
//     '#5EEAD4', '#F0F9FF', '#BAE6FD', '#7DD3FC', '#F3E8FF', '#C4B5FD',
//     '#A78BFA', '#FDF2F8', '#FBCFE8', '#F9A8D4'
//   ];

//   return (
//     <div className={`tiptap-editor border border-slate-600 rounded-lg bg-slate-800 ${className}`}>
//       {/* Toolbar */}
//       <div className="flex flex-wrap items-center gap-2 p-3 border-b border-slate-600 bg-slate-700/50">
//         {/* Text Formatting */}
//         <div className="flex items-center gap-1">
//           <button
//             onClick={() => editor.chain().focus().toggleBold().run()}
//             disabled={!editor.can().chain().focus().toggleBold().run()}
//             className={`p-2 rounded hover:bg-slate-600 transition-colors ${
//               editor.isActive('bold') ? 'bg-[#CEFF45] text-black' : 'text-slate-300'
//             }`}
//           >
//             <FaBold className="w-4 h-4" />
//           </button>
//           <button
//             onClick={() => editor.chain().focus().toggleItalic().run()}
//             disabled={!editor.can().chain().focus().toggleItalic().run()}
//             className={`p-2 rounded hover:bg-slate-600 transition-colors ${
//               editor.isActive('italic') ? 'bg-[#CEFF45] text-black' : 'text-slate-300'
//             }`}
//           >
//             <FaItalic className="w-4 h-4" />
//           </button>
//           <button
//             onClick={() => editor.chain().focus().toggleUnderline().run()}
//             className={`p-2 rounded hover:bg-slate-600 transition-colors ${
//               editor.isActive('underline') ? 'bg-[#CEFF45] text-black' : 'text-slate-300'
//             }`}
//           >
//             <FaUnderline className="w-4 h-4" />
//           </button>
//           <button
//             onClick={() => editor.chain().focus().toggleStrike().run()}
//             disabled={!editor.can().chain().focus().toggleStrike().run()}
//             className={`p-2 rounded hover:bg-slate-600 transition-colors ${
//               editor.isActive('strike') ? 'bg-[#CEFF45] text-black' : 'text-slate-300'
//             }`}
//           >
//             <FaStrikethrough className="w-4 h-4" />
//           </button>
//         </div>

//         {/* Separator */}
//         <div className="w-px h-6 bg-slate-600"></div>

//         {/* Lists */}
//         <div className="flex items-center gap-1">
//           <button
//             onClick={() => editor.chain().focus().toggleBulletList().run()}
//             className={`p-2 rounded hover:bg-slate-600 transition-colors ${
//               editor.isActive('bulletList') ? 'bg-[#CEFF45] text-black' : 'text-slate-300'
//             }`}
//           >
//             <FaList className="w-4 h-4" />
//           </button>
//           <button
//             onClick={() => editor.chain().focus().toggleOrderedList().run()}
//             className={`p-2 rounded hover:bg-slate-600 transition-colors ${
//               editor.isActive('orderedList') ? 'bg-[#CEFF45] text-black' : 'text-slate-300'
//             }`}
//           >
//             <FaListOl className="w-4 h-4" />
//           </button>
//         </div>

//         {/* Separator */}
//         <div className="w-px h-6 bg-slate-600"></div>

//         {/* Text Alignment */}
//         <div className="flex items-center gap-1">
//           <button
//             onClick={() => editor.chain().focus().setTextAlign('left').run()}
//             className={`p-2 rounded hover:bg-slate-600 transition-colors ${
//               editor.isActive({ textAlign: 'left' }) ? 'bg-[#CEFF45] text-black' : 'text-slate-300'
//             }`}
//           >
//             <FaAlignLeft className="w-4 h-4" />
//           </button>
//           <button
//             onClick={() => editor.chain().focus().setTextAlign('center').run()}
//             className={`p-2 rounded hover:bg-slate-600 transition-colors ${
//               editor.isActive({ textAlign: 'center' }) ? 'bg-[#CEFF45] text-black' : 'text-slate-300'
//             }`}
//           >
//             <FaAlignCenter className="w-4 h-4" />
//           </button>
//           <button
//             onClick={() => editor.chain().focus().setTextAlign('right').run()}
//             className={`p-2 rounded hover:bg-slate-600 transition-colors ${
//               editor.isActive({ textAlign: 'right' }) ? 'bg-[#CEFF45] text-black' : 'text-slate-300'
//             }`}
//           >
//             <FaAlignRight className="w-4 h-4" />
//           </button>
//           <button
//             onClick={() => editor.chain().focus().setTextAlign('justify').run()}
//             className={`p-2 rounded hover:bg-slate-600 transition-colors ${
//               editor.isActive({ textAlign: 'justify' }) ? 'bg-[#CEFF45] text-black' : 'text-slate-300'
//             }`}
//           >
//             <FaAlignJustify className="w-4 h-4" />
//           </button>
//         </div>

//         {/* Separator */}
//         <div className="w-px h-6 bg-slate-600"></div>

//         {/* Text Color */}
//         <div className="flex items-center gap-1">
//           <div className="relative group">
//             <button className="p-2 rounded hover:bg-slate-600 transition-colors text-slate-300">
//               <FaPalette className="w-4 h-4" />
//             </button>
//             <div className="absolute top-full left-0 mt-1 p-2 bg-slate-700 border border-slate-600 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
//               <div className="grid grid-cols-6 gap-1">
//                 {colors.map((color) => (
//                   <button
//                     key={color}
//                     onClick={() => editor.chain().focus().setColor(color).run()}
//                     className="w-6 h-6 rounded border border-slate-500 hover:scale-110 transition-transform"
//                     style={{ backgroundColor: color }}
//                     title={color}
//                   />
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>   

//         {/* Highlight */}
//         <div className="flex items-center gap-1">
//           <div className="relative group">
//             <button className="p-2 rounded hover:bg-slate-600 transition-colors text-slate-300">
//               <FaHighlighter className="w-4 h-4" />
//             </button>
//             <div className="absolute top-full left-0 mt-1 p-2 bg-slate-700 border border-slate-600 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
//               <div className="grid grid-cols-6 gap-1">
//                 <button
//                   onClick={() => editor.chain().focus().unsetHighlight().run()}
//                   className="w-6 h-6 rounded border border-slate-500 hover:scale-110 transition-transform bg-slate-600"
//                   title="Remove highlight"
//                 />
//                 {highlightColors.map((color) => (
//                   <button
//                     key={color}
//                     onClick={() => editor.chain().focus().setHighlight({ color }).run()}
//                     className="w-6 h-6 rounded border border-slate-500 hover:scale-110 transition-transform"
//                     style={{ backgroundColor: color }}
//                     title={color}
//                   />
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Editor Content */}
//       <div className="p-4">
//         <EditorContent 
//           editor={editor} 
//           className="prose prose-invert prose-slate max-w-none focus:outline-none"
//         />
//       </div>

//       <style jsx global>{`
//         .ProseMirror {
//           outline: none;
//           min-height: 100px;
//           color: #e2e8f0;
//           line-height: 1.6;
//         }
        
//         .ProseMirror p.is-editor-empty:first-child::before {
//           color: #64748b;
//           content: attr(data-placeholder);
//           float: left;
//           height: 0;
//           pointer-events: none;
//         }
        
//         .ProseMirror h1, .ProseMirror h2, .ProseMirror h3, 
//         .ProseMirror h4, .ProseMirror h5, .ProseMirror h6 {
//           color: #f1f5f9;
//           margin-top: 1.5rem;
//           margin-bottom: 0.5rem;
//           font-weight: 600;
//         }
        
//         .ProseMirror ul, .ProseMirror ol {
//           padding-left: 1.5rem;
//         }
        
//         .ProseMirror li {
//           margin: 0.25rem 0;
//         }
        
//         .ProseMirror blockquote {
//           border-left: 4px solid #475569;
//           padding-left: 1rem;
//           margin: 1rem 0;
//           color: #94a3b8;
//         }
        
//         .ProseMirror code {
//           background-color: #475569;
//           padding: 0.125rem 0.25rem;
//           border-radius: 0.25rem;
//           font-family: 'Courier New', monospace;
//           color: #f1f5f9;
//         }
        
//         .ProseMirror pre {
//           background-color: #1e293b;
//           padding: 1rem;
//           border-radius: 0.5rem;
//           overflow-x: auto;
//           margin: 1rem 0;
//         }
        
//         .ProseMirror pre code {
//           background: none;
//           padding: 0;
//           color: #e2e8f0;
//         }
//       `}</style>
//     </div>
//   );
// }
