import { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { MoreHorizontal, Plus, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { KanbanCard } from './KanbanCard';
import AddCardForm from './AddCardForm';
import type { Column, Card } from '@/types/kanban';
import { useKanbanStore } from '@/store/kanbanStore';
import { cn } from '@/lib/utils';

interface KanbanColumnProps {
  column: Column;
  cards: Card[];
  onCardClick: (card: Card) => void;
}

export function KanbanColumn({ column, cards, onCardClick }: KanbanColumnProps) {
  const [showAddCard, setShowAddCard] = useState(false);
  const deleteColumn = useKanbanStore((s) => s.deleteColumn);
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  const isAtLimit = column.cardLimit != null && cards.length >= column.cardLimit;

  return (
    <div className="flex flex-col w-[300px] shrink-0">
      {/* Header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2 min-w-0">
          <div
            className="w-3 h-3 rounded-full shrink-0"
            style={{ backgroundColor: column.color }}
          />
          <h3 className="font-semibold text-sm truncate">{column.title}</h3>
          <Badge variant="secondary" className="text-xs">
            {cards.length}
            {column.cardLimit ? `/${column.cardLimit}` : ''}
          </Badge>
        </div>

        <div className="flex items-center gap-0.5">
          <button
            onClick={() => setShowAddCard(true)}
            className="rounded-md p-1 text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
          >
            <Plus className="h-4 w-4" />
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger className="rounded-md p-1 text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer">
              <MoreHorizontal className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setShowAddCard(true)}>
                <Plus className="h-3.5 w-3.5 mr-1.5" />
                카드 추가
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => deleteColumn(column.id)}
              >
                <Trash2 className="h-3.5 w-3.5 mr-1.5" />
                컬럼 삭제
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Card limit warning */}
      {isAtLimit && (
        <div className="mx-1 mb-2 rounded-md bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 text-xs text-yellow-700 dark:text-yellow-400">
          카드 한도에 도달했습니다
        </div>
      )}

      {/* Cards */}
      <div
        ref={setNodeRef}
        className={cn(
          'flex-1 flex flex-col gap-2 p-2 rounded-lg bg-muted/50 min-h-[200px] overflow-y-auto transition-colors',
          isOver && 'bg-primary/5 ring-2 ring-primary/20'
        )}
      >
        <SortableContext
          items={cards.map((c) => c.id)}
          strategy={verticalListSortingStrategy}
        >
          {cards.map((card) => (
            <KanbanCard
              key={card.id}
              card={card}
              onClick={() => onCardClick(card)}
            />
          ))}
        </SortableContext>

        {showAddCard && (
          <AddCardForm
            columnId={column.id}
            onClose={() => setShowAddCard(false)}
          />
        )}
      </div>

      {/* Add card button */}
      {!showAddCard && (
        <button
          onClick={() => setShowAddCard(true)}
          className="mt-2 flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          카드 추가
        </button>
      )}
    </div>
  );
}
