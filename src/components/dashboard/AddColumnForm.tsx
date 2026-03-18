import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useKanbanStore } from '@/store/kanbanStore';

const columnColors = ['#6366f1', '#f59e0b', '#8b5cf6', '#22c55e', '#ef4444', '#3b82f6', '#ec4899'];

interface AddColumnFormProps {
  boardId: string;
}

export default function AddColumnForm({ boardId }: AddColumnFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [color, setColor] = useState(columnColors[0]);
  const addColumn = useKanbanStore((s) => s.addColumn);

  function handleSubmit() {
    if (!title.trim()) return;
    addColumn({
      id: `col-${Date.now()}`,
      boardId,
      title: title.trim(),
      color,
      order: 999,
    });
    setTitle('');
    setIsOpen(false);
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex h-10 min-w-[280px] items-center gap-2 rounded-xl border-2 border-dashed border-border px-4 text-sm text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground cursor-pointer shrink-0"
      >
        <Plus className="h-4 w-4" />
        컬럼 추가
      </button>
    );
  }

  return (
    <div className="min-w-[280px] shrink-0 rounded-xl border border-border bg-card p-3 shadow-sm">
      <input
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleSubmit();
          if (e.key === 'Escape') setIsOpen(false);
        }}
        placeholder="컬럼 이름"
        className="w-full rounded-md border border-input bg-transparent px-2.5 py-1.5 text-sm outline-none focus:border-ring"
      />
      <div className="mt-2 flex gap-1.5">
        {columnColors.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            className="h-5 w-5 rounded-full transition-transform cursor-pointer"
            style={{
              backgroundColor: c,
              outline: color === c ? '2px solid currentColor' : 'none',
              outlineOffset: '2px',
            }}
          />
        ))}
      </div>
      <div className="mt-2.5 flex items-center gap-1.5">
        <Button size="sm" onClick={handleSubmit} className="text-xs">
          추가
        </Button>
        <button
          onClick={() => setIsOpen(false)}
          className="rounded-md p-1 text-muted-foreground hover:text-foreground cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
