'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface EditableTextProps {
  value: string;
  onChange: (next: string) => void;
  isEditing: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  multiline?: boolean;
  className?: string;
  inputClassName?: string;
  ariaLabel?: string;
}

export default function EditableText({
  value,
  onChange,
  isEditing,
  as = 'span',
  multiline = false,
  className,
  inputClassName,
  ariaLabel,
}: EditableTextProps) {
  if (!isEditing) {
    const Tag = as;
    return <Tag className={className}>{value}</Tag>;
  }

  const sharedEditStyles =
    'w-full rounded-lg border border-blue-400/50 bg-[#0A1328]/90 px-3 py-1.5 text-slate-100 shadow-[0_0_16px_rgba(37,99,235,0.2)] outline-none transition-colors focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30';

  if (multiline) {
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={ariaLabel || 'Edit text'}
        rows={Math.max(2, Math.min(6, Math.ceil(value.length / 65)))}
        className={cn(
          sharedEditStyles,
          'resize-y leading-relaxed font-normal text-sm sm:text-base',
          inputClassName
        )}
      />
    );
  }

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={ariaLabel || 'Edit text'}
      className={cn(sharedEditStyles, inputClassName)}
    />
  );
}
