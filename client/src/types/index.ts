export interface Board {
    id: string;
    title: string;
    background: string;
    isStarred: boolean;
    createdAt: string;
    lists?: List[];
}

export interface List {
    id: string;
    title: string;
    position: number;
    boardId: string;
    cards?: Card[];
}

export interface Card {
    id: string;
    title: string;
    description: string | null;
    position: number;
    listId: string;
    archived: boolean;
    dueDate: string | null;
    labels: { label: Label }[];
    members: { member: Member; memberId: string }[];
    checklistItems: ChecklistItem[];
}

export interface Label {
    id: string;
    name: string;
    color: string;
}

export interface Member {
    id: string;
    name: string;
    email: string;
    avatarUrl: string | null;
}

export interface ChecklistItem {
    id: string;
    text: string;
    done: boolean;
    position: number;
    cardId: string;
}
