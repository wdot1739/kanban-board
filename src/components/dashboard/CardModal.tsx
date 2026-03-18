import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Trash2, Calendar, Tag, Users, Flag } from 'lucide-react';
import { useKanbanStore } from '@/store/kanbanStore';
import type { Card, Priority, LabelColor } from '@/types/kanban';
import { cn } from '@/lib/utils';

interface CardModalProps {
  card: Card | null;
  onClose: () => void;
}

const priorityOptions: { value: Priority; label: string; color: string }[] = [
  { value: 'urgent', label: '긴급', color: 'bg-red-500' },
  { value: 'high', label: '높음', color: 'bg-orange-500' },
  { value: 'medium', label: '보통', color: 'bg-blue-500' },
  { value: 'low', label: '낮음', color: 'bg-gray-400' },
];

const labelColorMap: Record<LabelColor, string> = {
  red: 'bg-red-100 text-red-700',
  orange: 'bg-orange-100 text-orange-700',
  yellow: 'bg-yellow-100 text-yellow-700',
  green: 'bg-green-100 text-green-700',
  blue: 'bg-blue-100 text-blue-700',
  purple: 'bg-purple-100 text-purple-700',
  gray: 'bg-gray-100 text-gray-600',
};

const availableLabels: { name: string; color: LabelColor }[] = [
  { name: '버그', color: 'red' },
  { name: '기능', color: 'blue' },
  { name: '개선', color: 'green' },
  { name: '긴급', color: 'orange' },
  { name: '디자인', color: 'purple' },
  { name: '문서', color: 'yellow' },
  { name: '테스트', color: 'gray' },
];

export default function CardModal({ card, onClose }: CardModalProps) {
  const { updateCard, deleteCard } = useKanbanStore();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    if (card) {
      setTitle(card.title);
      setDescription(card.description);
      setPriority(card.priority);
      setDueDate(card.dueDate ?? '');
    }
  }, [card]);

  if (!card) return null;

  function handleSave() {
    if (!card) return;
    updateCard(card.id, {
      title,
      description,
      priority,
      dueDate: dueDate || undefined,
    });
    onClose();
  }

  function handleDelete() {
    if (!card) return;
    deleteCard(card.id);
    onClose();
  }

  function toggleLabel(name: string, color: LabelColor) {
    if (!card) return;
    const exists = card.labels.find((l) => l.name === name);
    if (exists) {
      updateCard(card.id, {
        labels: card.labels.filter((l) => l.name !== name),
      });
    } else {
      updateCard(card.id, {
        labels: [...card.labels, { id: `l-${Date.now()}`, name, color }],
      });
    }
  }

  return (
    <Dialog open={!!card} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="sm:max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="sr-only">카드 편집</DialogTitle>
          <DialogDescription className="sr-only">카드 정보를 수정합니다</DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          {/* Title */}
          <div>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full text-lg font-semibold bg-transparent border-none outline-none focus:ring-0 p-0 text-foreground"
              placeholder="카드 제목"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1.5 block">
              설명
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full min-h-[80px] rounded-md border border-input bg-transparent px-3 py-2 text-sm outline-none focus:border-ring resize-none"
              placeholder="카드 설명을 입력하세요..."
            />
          </div>

          {/* Priority */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
              <Flag className="h-3.5 w-3.5" />
              우선순위
            </label>
            <div className="flex gap-2">
              {priorityOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setPriority(opt.value)}
                  className={cn(
                    'flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border transition-colors cursor-pointer',
                    priority === opt.value
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border text-muted-foreground hover:border-primary/30'
                  )}
                >
                  <div className={cn('h-2 w-2 rounded-full', opt.color)} />
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Labels */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
              <Tag className="h-3.5 w-3.5" />
              라벨
            </label>
            <div className="flex flex-wrap gap-1.5">
              {availableLabels.map((label) => {
                const active = card.labels.some((l) => l.name === label.name);
                return (
                  <button
                    key={label.name}
                    onClick={() => toggleLabel(label.name, label.color)}
                    className="cursor-pointer"
                  >
                    <Badge
                      variant={active ? 'default' : 'outline'}
                      className={cn(
                        'text-xs transition-colors',
                        active && labelColorMap[label.color]
                      )}
                    >
                      {label.name}
                    </Badge>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Assignees */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
              <Users className="h-3.5 w-3.5" />
              담당자
            </label>
            <div className="flex flex-wrap gap-2">
              {card.assignees.map((member) => (
                <div key={member.id} className="flex items-center gap-1.5 rounded-full bg-muted px-2 py-1">
                  <Avatar className="h-5 w-5">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback className="text-[8px]">{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="text-xs">{member.name}</span>
                </div>
              ))}
              {card.assignees.length === 0 && (
                <p className="text-xs text-muted-foreground">담당자 없음</p>
              )}
            </div>
          </div>

          {/* Due date */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1.5">
              <Calendar className="h-3.5 w-3.5" />
              마감일
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="rounded-md border border-input bg-transparent px-3 py-1.5 text-sm outline-none focus:border-ring"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-2 border-t border-border">
            <Button
              variant="destructive"
              size="sm"
              onClick={handleDelete}
              className="gap-1.5"
            >
              <Trash2 className="h-3.5 w-3.5" />
              삭제
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={onClose}>
                취소
              </Button>
              <Button size="sm" onClick={handleSave}>
                저장
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
