import { useState } from 'react';
import {
  LayoutDashboard,
  Plus,
  LogOut,
  Kanban,
  BarChart3,
  Briefcase,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useKanbanStore } from '@/store/kanbanStore';
import { useAuthStore } from '@/store/authStore';
import { cn } from '@/lib/utils';

const boardIcons = [LayoutDashboard, BarChart3, Briefcase];

export default function AppSidebar() {
  const navigate = useNavigate();
  const { boards, currentBoardId, setCurrentBoard, addBoard } = useKanbanStore();
  const { user: currentUser, logout } = useAuthStore();
  const [isAdding, setIsAdding] = useState(false);
  const [newBoardTitle, setNewBoardTitle] = useState('');

  function handleAddBoard() {
    if (!newBoardTitle.trim()) return;
    addBoard({
      id: `board-${Date.now()}`,
      title: newBoardTitle.trim(),
      description: '',
      members: [],
      columns: [],
      createdAt: new Date().toISOString(),
    });
    setNewBoardTitle('');
    setIsAdding(false);
  }

  return (
    <aside className="flex h-full w-64 flex-col bg-[#1e1b4b] text-white shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2 px-5 py-5">
        <Kanban className="h-7 w-7 text-indigo-300" />
        <span className="text-xl font-bold tracking-tight">KanFlow</span>
      </div>

      {/* Board list */}
      <nav className="flex-1 overflow-y-auto px-3 py-2">
        <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-indigo-300/70">
          보드 목록
        </p>
        <ul className="space-y-1">
          {boards.map((board, i) => {
            const Icon = boardIcons[i % boardIcons.length];
            const active = board.id === currentBoardId;
            return (
              <li key={board.id}>
                <button
                  onClick={() => { setCurrentBoard(board.id); navigate(`/dashboard/${board.id}`); }}
                  className={cn(
                    'flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer',
                    active
                      ? 'bg-indigo-600/40 text-white'
                      : 'text-indigo-200 hover:bg-indigo-600/20 hover:text-white'
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{board.title}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Add board */}
        {isAdding ? (
          <div className="mt-2 px-2">
            <input
              autoFocus
              value={newBoardTitle}
              onChange={(e) => setNewBoardTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAddBoard();
                if (e.key === 'Escape') setIsAdding(false);
              }}
              placeholder="보드 이름"
              className="w-full rounded-md border border-indigo-400/30 bg-indigo-900/50 px-2.5 py-1.5 text-sm text-white placeholder:text-indigo-300/50 outline-none focus:border-indigo-400"
            />
            <div className="mt-1.5 flex gap-1">
              <Button
                size="sm"
                onClick={handleAddBoard}
                className="flex-1 bg-indigo-500 hover:bg-indigo-400 text-white text-xs"
              >
                추가
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setIsAdding(false)}
                className="text-indigo-300 hover:text-white hover:bg-indigo-600/30 text-xs"
              >
                취소
              </Button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-indigo-300 transition-colors hover:bg-indigo-600/20 hover:text-white cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>새 보드</span>
          </button>
        )}
      </nav>

      {/* User section */}
      <div className="border-t border-indigo-700/50 p-3">
        <div className="flex items-center gap-3 rounded-lg px-2 py-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src={currentUser?.avatar} />
            <AvatarFallback className="bg-indigo-500 text-white text-xs">
              {currentUser?.name?.charAt(0) ?? 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{currentUser?.name ?? '사용자'}</p>
            <p className="text-xs text-indigo-300/70 truncate">{currentUser?.email ?? ''}</p>
          </div>
          <button
            onClick={() => { logout(); navigate('/'); }}
            className="rounded-md p-1.5 text-indigo-300 transition-colors hover:bg-indigo-600/30 hover:text-white cursor-pointer"
            title="로그아웃"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
