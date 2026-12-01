"use client";

import { useState } from "react";

interface Props {
  value: string;
  onChange: (val: string) => void;
  onSelect?: () => void;
  multiline?: boolean;
  placeholder?: string;
  className?: string;
}

export function InlineEditableText({ value, onChange, onSelect, multiline, placeholder, className = "" }: Props) {
  const [editing, setEditing] = useState(false);

  const start = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect?.();
    setEditing(true);
  };

  if (editing) {
    const shared = {
      autoFocus: true,
      value,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
      onBlur: () => setEditing(false),
      onClick: (e: React.MouseEvent) => e.stopPropagation(),
      className: `w-full rounded-xl bg-emerald-500/15 px-1.5 outline-2 outline-emerald-500 ${className}`,
    };
    return multiline ? <textarea rows={3} {...shared} /> : <input onKeyDown={(e) => { if (e.key === "Enter") setEditing(false); }} {...shared} />;
  }

  return (
    <span
      onClick={start}
      title="اضغط للتعديل مباشرة"
      className={`inline-block cursor-text rounded-xl border border-transparent px-1 transition hover:border-dashed hover:border-emerald-500 hover:bg-emerald-500/10 ${className}`}
    >
      {value || placeholder || "اضغط للكتابة..."}
    </span>
  );
}
