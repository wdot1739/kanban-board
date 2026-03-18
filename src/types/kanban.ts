export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type LabelColor = 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'purple' | 'gray';

export interface Label {
  id: string;
  name: string;
  color: LabelColor;
}

export interface Member {
  id: string;
  name: string;
  avatar: string;
  email: string;
}

export interface Card {
  id: string;
  columnId: string;
  title: string;
  description: string;
  priority: Priority;
  labels: Label[];
  assignees: Member[];
  dueDate?: string;
  createdAt: string;
  order: number;
}

export interface Column {
  id: string;
  boardId: string;
  title: string;
  color: string;
  order: number;
  cardLimit?: number;
}

export interface Board {
  id: string;
  title: string;
  description: string;
  members: Member[];
  columns: Column[];
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}
