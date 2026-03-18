import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Card, LabelColor } from '@/types/kanban';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Calendar, AlertTriangle, GripVertical } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KanbanCardProps {
  card: Card;
  isOverlay?: boolean;
  onClick?: () => void;
}

const labelColors: Record<LabelColor, string> = {
  red: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  orange: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  yellow: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  green: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  blue: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  purple: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  gray: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400',
};

const priorityConfig = {
  low: { color: 'text-gray-400', badge: 'bg-gray-100 text-gray-600 border-gray-200', label: '낮음' },
  medium: { color: 'text-blue-500', badge: 'bg-blue-100 text-blue-700 border-blue-200', label: '보통' },
  high: { color: 'text-orange-500', badge: 'bg-orange-100 text-orange-700 border-orange-200', label: '높음' },
  urgent: { color: 'text-red-500', badge: 'bg-red-100 text-red-700 border-red-200', label: '긴급' },
};

export function KanbanCard({ card, isOverlay, onClick }: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const priority = priorityConfig[card.priority];
  const isOverdue = card.dueDate && new Date(card.dueDate) < new Date();

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'group relative p-3 rounded-lg border bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow',
        isDragging && 'opacity-50',
        isOverlay && 'shadow-lg rotate-2',
        onClick && 'cursor-pointer'
      )}
      onClick={onClick}
    >
      {/* Drag handle - always visible */}
      <button
        {...attributes}
        {...listeners}
        className="absolute left-1 top-1/2 -translate-y-1/2 rounded p-0.5 text-gray-300 hover:text-gray-500 hover:bg-gray-100 cursor-grab active:cursor-grabbing transition-colors"
        onClick={(e) => e.stopPropagation()}
        title="드래그하여 이동"
      >
        <GripVertical className="h-4 w-4" />
      </button>

      <div className="pl-5">
        {/* Labels */}
        {card.labels.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {card.labels.map((label) => (
              <Badge
                key={label.id}
                variant="secondary"
                className={cn('text-[10px] px-1.5 py-0', labelColors[label.color])}
              >
                {label.name}
              </Badge>
            ))}
          </div>
        )}

        {/* Title */}
        <h4 className="text-sm font-medium mb-1 leading-snug">{card.title}</h4>
        {card.description && (
          <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{card.description}</p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Priority */}
            <span className={cn(
              'inline-flex items-center rounded-full border px-1.5 py-0.5 text-[10px] font-medium',
              priority.badge
            )}>
              {(card.priority === 'urgent' || card.priority === 'high') && (
                <AlertTriangle className={cn('h-2.5 w-2.5 mr-0.5', priority.color)} />
              )}
              {priority.label}
            </span>

            {/* Due date */}
            {card.dueDate && (
              <span className={cn(
                'flex items-center gap-1 text-[10px]',
                isOverdue ? 'text-red-600 font-medium' : 'text-muted-foreground'
              )}>
                <Calendar className="h-2.5 w-2.5" />
                {new Date(card.dueDate).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' })}
              </span>
            )}
          </div>

          {/* Assignees */}
          {card.assignees.length > 0 && (
            <div className="flex -space-x-1.5">
              {card.assignees.slice(0, 3).map((member) => (
                <Avatar key={member.id} className="h-5 w-5 border border-card">
                  <AvatarImage src={member.avatar} />
                  <AvatarFallback className="text-[8px] bg-indigo-100 text-indigo-700">
                    {member.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
