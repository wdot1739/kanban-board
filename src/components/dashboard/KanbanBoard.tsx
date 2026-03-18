import { useCallback, useState } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import type { Board, Card } from '@/types/kanban';
import { useKanbanStore } from '@/store/kanbanStore';
import { KanbanColumn } from './KanbanColumn';
import { KanbanCard } from './KanbanCard';
import AddColumnForm from './AddColumnForm';
import CardModal from './CardModal';

interface KanbanBoardProps {
  board: Board;
}

export function KanbanBoard({ board }: KanbanBoardProps) {
  const { cards, moveCard } = useKanbanStore();
  const [activeCard, setActiveCard] = useState<Card | null>(null);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  const getColumnCards = useCallback(
    (columnId: string) =>
      cards
        .filter((c) => c.columnId === columnId)
        .sort((a, b) => a.order - b.order),
    [cards]
  );

  const handleDragStart = (event: DragStartEvent) => {
    const card = cards.find((c) => c.id === event.active.id);
    if (card) setActiveCard(card);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    const activeCardData = cards.find((c) => c.id === activeId);
    if (!activeCardData) return;

    const overColumn = board.columns.find((col) => col.id === overId);
    if (overColumn && activeCardData.columnId !== overId) {
      const targetCards = getColumnCards(overId);
      moveCard(activeId, overId, targetCards.length);
      return;
    }

    const overCard = cards.find((c) => c.id === overId);
    if (overCard && activeCardData.columnId !== overCard.columnId) {
      const targetCards = getColumnCards(overCard.columnId);
      const overIndex = targetCards.findIndex((c) => c.id === overId);
      moveCard(activeId, overCard.columnId, overIndex);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveCard(null);

    if (!over || active.id === over.id) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    const activeCardData = cards.find((c) => c.id === activeId);
    const overCard = cards.find((c) => c.id === overId);

    if (activeCardData && overCard && activeCardData.columnId === overCard.columnId) {
      const columnCards = getColumnCards(activeCardData.columnId);
      const overIndex = columnCards.findIndex((c) => c.id === overId);
      moveCard(activeId, activeCardData.columnId, overIndex);
    }
  };

  // Sync selectedCard with latest store data
  const currentSelectedCard = selectedCard
    ? cards.find((c) => c.id === selectedCard.id) ?? null
    : null;

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 p-6 h-full overflow-x-auto">
          {board.columns
            .sort((a, b) => a.order - b.order)
            .map((column) => {
              const columnCards = getColumnCards(column.id);
              return (
                <SortableContext
                  key={column.id}
                  items={columnCards.map((c) => c.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <KanbanColumn
                    column={column}
                    cards={columnCards}
                    onCardClick={setSelectedCard}
                  />
                </SortableContext>
              );
            })}

          <AddColumnForm boardId={board.id} />
        </div>
        <DragOverlay>
          {activeCard ? <KanbanCard card={activeCard} isOverlay /> : null}
        </DragOverlay>
      </DndContext>

      {/* Card detail modal */}
      <CardModal
        card={currentSelectedCard}
        onClose={() => setSelectedCard(null)}
      />
    </>
  );
}
