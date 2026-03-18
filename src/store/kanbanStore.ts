import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Board, Card, Column } from '@/types/kanban';
import { mockBoards, mockCards } from '@/lib/mockData';

interface KanbanState {
  boards: Board[];
  cards: Card[];
  currentBoardId: string | null;
  initialized: boolean;
  initializeData: () => void;
  setCurrentBoard: (boardId: string) => void;
  addBoard: (board: Board) => void;
  addColumn: (column: Column) => void;
  deleteColumn: (columnId: string) => void;
  addCard: (card: Card) => void;
  updateCard: (cardId: string, updates: Partial<Card>) => void;
  deleteCard: (cardId: string) => void;
  moveCard: (cardId: string, targetColumnId: string, newOrder: number) => void;
  reorderCards: (columnId: string, cardIds: string[]) => void;
}

export const useKanbanStore = create<KanbanState>()(
  persist(
    (set, get) => ({
      boards: [],
      cards: [],
      currentBoardId: null,
      initialized: false,

      initializeData: () => {
        if (!get().initialized) {
          set({ boards: mockBoards, cards: mockCards, initialized: true });
        }
      },

      setCurrentBoard: (boardId: string) => {
        set({ currentBoardId: boardId });
      },

      addBoard: (board: Board) => {
        set((state) => ({ boards: [...state.boards, board] }));
      },

      addColumn: (column: Column) => {
        set((state) => ({
          boards: state.boards.map((b) =>
            b.id === column.boardId
              ? { ...b, columns: [...b.columns, column] }
              : b
          ),
        }));
      },

      deleteColumn: (columnId: string) => {
        set((state) => ({
          boards: state.boards.map((b) => ({
            ...b,
            columns: b.columns.filter((c) => c.id !== columnId),
          })),
          cards: state.cards.filter((c) => c.columnId !== columnId),
        }));
      },

      addCard: (card: Card) => {
        set((state) => ({ cards: [...state.cards, card] }));
      },

      updateCard: (cardId: string, updates: Partial<Card>) => {
        set((state) => ({
          cards: state.cards.map((c) =>
            c.id === cardId ? { ...c, ...updates } : c
          ),
        }));
      },

      deleteCard: (cardId: string) => {
        set((state) => ({
          cards: state.cards.filter((c) => c.id !== cardId),
        }));
      },

      moveCard: (cardId: string, targetColumnId: string, newOrder: number) => {
        set((state) => {
          const cards = [...state.cards];
          const cardIndex = cards.findIndex((c) => c.id === cardId);
          if (cardIndex === -1) return state;

          const card = cards[cardIndex];
          const oldColumnId = card.columnId;

          const oldColumnCards = cards
            .filter((c) => c.id !== cardId && c.columnId === oldColumnId)
            .sort((a, b) => a.order - b.order)
            .map((c, i) => ({ ...c, order: i }));

          const newColumnCards = cards
            .filter((c) => c.id !== cardId && c.columnId === targetColumnId)
            .sort((a, b) => a.order - b.order);

          newColumnCards.splice(newOrder, 0, {
            ...card,
            columnId: targetColumnId,
            order: newOrder,
          });

          const reorderedNew = newColumnCards.map((c, i) => ({ ...c, order: i }));

          const updatedIds = new Set([
            cardId,
            ...oldColumnCards.map((c) => c.id),
            ...reorderedNew.map((c) => c.id),
          ]);

          const unchanged = cards.filter((c) => !updatedIds.has(c.id));
          return {
            cards: [...unchanged, ...oldColumnCards, ...reorderedNew],
          };
        });
      },

      reorderCards: (columnId: string, cardIds: string[]) => {
        set((state) => ({
          cards: state.cards.map((c) => {
            if (c.columnId !== columnId) return c;
            const newOrder = cardIds.indexOf(c.id);
            return newOrder !== -1 ? { ...c, order: newOrder } : c;
          }),
        }));
      },
    }),
    { name: 'kanban-store' }
  )
);
