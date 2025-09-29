import { useRef } from "react";

//UI Components
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface RichTextEditorProps {
  content: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const RichTextEditor = ({
  content,
  onChange,
  placeholder,
  className,
}: RichTextEditorProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const insertText = (beforeText: string, afterText: string = ""): void => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selectedText = text.substring(start, end);

    const newText =
      text.substring(0, start) +
      beforeText +
      selectedText +
      afterText +
      text.substring(end);

    onChange(newText);

    // Set cursor position after insertion
    setTimeout(() => {
      textarea.focus();
      const newCursorPos = start + beforeText.length + selectedText.length;
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  const insertBold = (): void => {
    insertText("**", "**");
  };

  const insertItalic = (): void => {
    insertText("*", "*");
  };

  const insertBulletList = (): void => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const text = textarea.value;

    // Check if we're at the start of a line
    const beforeCursor = text.substring(0, start);
    const atLineStart =
      beforeCursor.length === 0 || beforeCursor.endsWith("\n");

    if (atLineStart) {
      insertText("• ");
    } else {
      insertText("\n• ");
    }
  };

  const insertNumberedList = (): void => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const text = textarea.value;

    // Check if we're at the start of a line
    const beforeCursor = text.substring(0, start);
    const atLineStart =
      beforeCursor.length === 0 || beforeCursor.endsWith("\n");

    if (atLineStart) {
      insertText("1. ");
    } else {
      insertText("\n1. ");
    }
  };

  const insertLineBreak = (): void => {
    insertText("\n");
  };

  return (
    <div className="border rounded-md">
      {/* Toolbar */}
      <div className="border-b p-2 flex gap-2 flex-wrap bg-gray-50">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={insertBold}
          className="h-8 px-3"
          title="Bold (**text**)"
        >
          <strong>B</strong>
        </Button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={insertItalic}
          className="h-8 px-3"
          title="Italic (*text*)"
        >
          <em>I</em>
        </Button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={insertBulletList}
          className="h-8 px-3"
          title="Bullet List"
        >
          &#8226; List
        </Button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={insertNumberedList}
          className="h-8 px-3"
          title="Numbered List"
        >
          1. List
        </Button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={insertLineBreak}
          className="h-8 px-3"
          title="Line Break"
        >
          ↵
        </Button>
      </div>

      {/* Editor Content */}
      <Textarea
        ref={textareaRef}
        value={content || ""}
        onChange={(e) => onChange(e.target.value)}
        className={`min-h-[150px] border-0 focus:ring-0 resize-none font-mono text-sm ${
          className || ""
        }`}
        placeholder={placeholder}
        rows={8}
      />
    </div>
  );
};

export default RichTextEditor;
