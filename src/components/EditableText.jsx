import { useLayoutEffect, useRef, useState } from "react";

/**
 * Inline WYSIWYG text — double-click to edit in place, blur/Enter to commit,
 * Escape to cancel. Used on the website canvas so section copy can be
 * changed directly on screen, not only through the inspector panel.
 *
 * While `editing`, children are intentionally NOT re-rendered from `value` —
 * the DOM node's text is set once (via ref, in the effect below) and then
 * owned by the user's typing. Letting React keep diffing `value` into a
 * contentEditable node fights the browser's own cursor/selection handling.
 */
export default function EditableText({
  as: Tag = "span",
  value,
  onCommit,
  className = "",
  style,
  multiline = false,
  disabled = false,
}) {
  const ref = useRef(null);
  const [editing, setEditing] = useState(false);

  useLayoutEffect(() => {
    if (editing && ref.current) {
      ref.current.textContent = value ?? "";
      ref.current.focus();
      const range = document.createRange();
      range.selectNodeContents(ref.current);
      range.collapse(false);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editing]);

  if (disabled || !onCommit) {
    return (
      <Tag className={className} style={style}>
        {value}
      </Tag>
    );
  }

  const startEdit = (e) => {
    e.stopPropagation();
    setEditing(true);
  };

  const commit = () => {
    setEditing(false);
    const next = ref.current?.textContent ?? value;
    if (next !== value) onCommit(next);
  };

  const handleKeyDown = (e) => {
    e.stopPropagation();
    if (!multiline && e.key === "Enter") {
      e.preventDefault();
      ref.current?.blur();
    }
    if (e.key === "Escape") {
      if (ref.current) ref.current.textContent = value ?? "";
      ref.current?.blur();
    }
  };

  return (
    <Tag
      ref={ref}
      className={`${className} ${editing ? "is-editing-text" : ""}`}
      style={style}
      contentEditable={editing}
      suppressContentEditableWarning
      onDoubleClick={startEdit}
      onClick={editing ? (e) => e.stopPropagation() : undefined}
      onBlur={editing ? commit : undefined}
      onKeyDown={editing ? handleKeyDown : undefined}
      title={!editing ? "Double-click to edit" : undefined}
    >
      {editing ? undefined : value}
    </Tag>
  );
}
