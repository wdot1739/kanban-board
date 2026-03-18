import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useKanbanStore } from '@/store/kanbanStore';

interface AddCardFormProps {
  columnId: string;
  onClose: () => void;
}

export default function AddCardForm({ columnId, onClose }: AddCardFormProps) {
  const [title, setTitle] = useState('');
  const addCard = useKanbanStore((s) => s.addCard);

  function handleSubmit() {
    if (!title.trim()) return;
    addCard({
      id: `card-${Date.now()}`,
      columnId,
      title: title.trim(),
      description: '',
      priority: 'medium',
      labels: [],
      assignees: [],
      createdAt: new Date().toISOString(),
      order: 999,
    });
    setTitle('');
    onClose();
  }

  return (
    <div className="rounded-lg border border-border bg-card p-2 shadow-sm">
      <textarea
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
          }
          if (e.key === 'Escape') onClose();
        }}
        placeholder="카드 제목을 입력하세요..."
        className="w-full resize-none rounded-md bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-muted-foreground"
        rows={2}
      />
      <div className="flex items-center gap-1.5 mt-1">
        <Button size="sm" onClick={handleSubmit} className="text-xs">
          추가
        </Button>
        <button
          onClick={onClose}
          className="rounded-md p-1 text-muted-foreground hover:text-foreground cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
