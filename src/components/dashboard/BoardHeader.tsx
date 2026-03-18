import { Search, UserPlus, Settings, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage, AvatarGroup } from '@/components/ui/avatar';
import type { Board } from '@/types/kanban';

interface BoardHeaderProps {
  board: Board;
}

export default function BoardHeader({ board }: BoardHeaderProps) {
  return (
    <header className="flex items-center justify-between border-b border-border bg-background px-6 py-4">
      <div className="min-w-0">
        <h1 className="text-xl font-bold text-foreground">{board.title}</h1>
        {board.description && (
          <p className="mt-0.5 text-sm text-muted-foreground truncate max-w-md">
            {board.description}
          </p>
        )}
      </div>

      <div className="flex items-center gap-3">
        {/* Member avatars */}
        <AvatarGroup>
          {board.members.slice(0, 4).map((member) => (
            <Avatar key={member.id} className="h-8 w-8 border-2 border-background">
              <AvatarImage src={member.avatar} alt={member.name} />
              <AvatarFallback className="text-xs bg-indigo-100 text-indigo-700">
                {member.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
          ))}
          {board.members.length > 4 && (
            <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-medium text-muted-foreground">
              +{board.members.length - 4}
            </div>
          )}
        </AvatarGroup>

        <Button variant="outline" size="sm" className="gap-1.5">
          <UserPlus className="h-3.5 w-3.5" />
          멤버 초대
        </Button>

        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Filter className="h-4 w-4" />
        </Button>

        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Search className="h-4 w-4" />
        </Button>

        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Settings className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
