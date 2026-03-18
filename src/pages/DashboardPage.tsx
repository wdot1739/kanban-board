import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { useKanbanStore } from '@/store/kanbanStore';
import AppSidebar from '@/components/dashboard/AppSidebar';
import BoardHeader from '@/components/dashboard/BoardHeader';
import { KanbanBoard } from '@/components/dashboard/KanbanBoard';
import { Kanban } from 'lucide-react';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { boardId } = useParams();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const { boards, currentBoardId, setCurrentBoard, initializeData } = useKanbanStore();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    initializeData();
  }, [isAuthenticated, navigate, initializeData]);

  useEffect(() => {
    if (boardId) {
      setCurrentBoard(boardId);
    } else if (boards.length > 0 && !currentBoardId) {
      setCurrentBoard(boards[0].id);
      navigate(`/dashboard/${boards[0].id}`, { replace: true });
    }
  }, [boardId, boards, currentBoardId, setCurrentBoard, navigate]);

  const currentBoard = boards.find((b) => b.id === (boardId || currentBoardId));

  if (!isAuthenticated) return null;

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Dark sidebar */}
      <AppSidebar />

      {/* Main content */}
      <main className="flex flex-1 flex-col overflow-hidden">
        {currentBoard ? (
          <>
            <BoardHeader board={currentBoard} />
            <div className="flex-1 overflow-hidden">
              <KanbanBoard board={currentBoard} />
            </div>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center">
            <div className="text-center">
              <Kanban className="mx-auto h-12 w-12 text-muted-foreground/50 mb-3" />
              <h2 className="text-lg font-semibold text-foreground">보드를 선택하세요</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                왼쪽 사이드바에서 보드를 선택하거나 새 보드를 만드세요
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
