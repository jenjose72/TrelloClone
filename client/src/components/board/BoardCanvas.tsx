import React, { useState } from 'react';
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    defaultDropAnimationSideEffects,
} from '@dnd-kit/core';
import type {
    DragEndEvent,
    DragOverEvent,
    DragStartEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    horizontalListSortingStrategy,
} from '@dnd-kit/sortable';
import ListColumn from './ListColumn';
import AddListButton from './AddListButton';
import CardTile from '../card/CardTile';
import type { List, Card } from '../../types';
import { useUpdateList } from '../../hooks/useLists';
import { useUpdateCard } from '../../hooks/useCards';

interface BoardCanvasProps {
    boardId: string;
    lists: List[];
}

const BoardCanvas: React.FC<BoardCanvasProps> = ({ boardId, lists }) => {
    const [activeList, setActiveList] = useState<List | null>(null);
    const [activeCard, setActiveCard] = useState<Card | null>(null);
    const [orderedLists, setOrderedLists] = useState<List[]>(lists);

    // Sync orderedLists with lists prop when it changes (e.g. after mutation)
    React.useEffect(() => {
        setOrderedLists(lists);
    }, [lists]);

    const updateListMutation = useUpdateList(boardId);
    const updateCardMutation = useUpdateCard(boardId);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragStart = (event: DragStartEvent) => {
        const { active } = event;
        const { type, data } = active.data.current || {};

        if (type === 'List') {
            setActiveList(data);
        } else if (type === 'Card') {
            setActiveCard(data);
        }
    };

    const handleDragOver = (event: DragOverEvent) => {
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        if (activeId === overId) return;

        const activeType = active.data.current?.type;
        const overType = over.data.current?.type;

        if (activeType === 'Card') {
            const activeCard = active.data.current?.data as Card;

            // Find containers
            const activeListId = activeCard.listId;
            let overListId = '';

            if (overType === 'List') {
                overListId = over.id as string;
            } else if (overType === 'Card') {
                overListId = (over.data.current?.data as Card).listId;
            }

            if (!overListId) return;

            if (activeListId !== overListId) {
                // Move card across lists in local state
                setOrderedLists((prev) => {
                    const newLists = [...prev];
                    const sourceListIndex = newLists.findIndex((l) => l.id === activeListId);
                    const destListIndex = newLists.findIndex((l) => l.id === overListId);

                    if (sourceListIndex === -1 || destListIndex === -1) return prev;

                    const sourceList = { ...newLists[sourceListIndex] };
                    const destList = { ...newLists[destListIndex] };

                    const sourceCards = [...(sourceList.cards || [])];
                    const destCards = [...(destList.cards || [])];

                    const cardIndex = sourceCards.findIndex((c) => c.id === activeId);
                    if (cardIndex === -1) return prev;

                    const [movedCard] = sourceCards.splice(cardIndex, 1);

                    // Update the card's listId locally
                    const updatedCard = { ...movedCard, listId: overListId };

                    // Determine where to insert in dest list
                    let insertIndex = 0;
                    if (overType === 'Card') {
                        insertIndex = destCards.findIndex((c) => c.id === overId);
                    } else {
                        insertIndex = destCards.length;
                    }

                    destCards.splice(insertIndex, 0, updatedCard);

                    sourceList.cards = sourceCards;
                    destList.cards = destCards;

                    newLists[sourceListIndex] = sourceList;
                    newLists[destListIndex] = destList;

                    return newLists;
                });
            } else {
                // Sorting within same list
                setOrderedLists((prev) => {
                    const newLists = [...prev];
                    const listIndex = newLists.findIndex((l) => l.id === activeListId);
                    if (listIndex === -1) return prev;

                    const list = { ...newLists[listIndex] };
                    const cards = [...(list.cards || [])];

                    const oldIndex = cards.findIndex((c) => c.id === activeId);
                    const newIndex = cards.findIndex((c) => c.id === overId);

                    if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
                        list.cards = arrayMove(cards, oldIndex, newIndex);
                        newLists[listIndex] = list;
                        return newLists;
                    }

                    return prev;
                });
            }
        }
    };

    const handleDragEnd = (event: DragEndEvent) => {
        setActiveList(null);
        setActiveCard(null);

        const { active, over } = event;
        if (!over) {
            // Revert local state if dropped outside
            setOrderedLists(lists);
            return;
        }

        const activeId = active.id;
        const overId = over.id;

        const type = active.data.current?.type;

        if (type === 'List') {
            if (activeId === overId) return;

            const oldIndex = lists.findIndex((l) => l.id === activeId);
            const newIndex = lists.findIndex((l) => l.id === overId);

            const newListsArr = arrayMove(lists, oldIndex, newIndex);
            const prevList = newListsArr[newIndex - 1];
            const nextList = newListsArr[newIndex + 1];

            let newPos = 0;
            if (!prevList) newPos = nextList.position / 2;
            else if (!nextList) newPos = prevList.position + 1024;
            else newPos = (prevList.position + nextList.position) / 2;

            updateListMutation.mutate({ id: activeId as string, data: { position: newPos } });
        } else if (type === 'Card') {
            // Find where the card is in our local state to get its final resting place
            let finalCard: Card | null = null;
            let finalListId = '';
            let listCards: Card[] = [];

            for (const list of orderedLists) {
                const card = list.cards?.find(c => c.id === activeId);
                if (card) {
                    finalCard = card;
                    finalListId = list.id;
                    listCards = list.cards || [];
                    break;
                }
            }

            if (!finalCard) {
                setOrderedLists(lists);
                return;
            }

            const cardIndex = listCards.findIndex(c => c.id === activeId);
            const prevCard = listCards[cardIndex - 1];
            const nextCard = listCards[cardIndex + 1];

            let newPos = 0;
            if (!prevCard) newPos = nextCard ? nextCard.position / 2 : 1024;
            else if (!nextCard) newPos = prevCard.position + 1024;
            else newPos = (prevCard.position + nextCard.position) / 2;

            updateCardMutation.mutate({
                id: activeId as string,
                data: { position: newPos, listId: finalListId }
            });
        }
    };

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
        >
            <div className="flex-1 flex overflow-x-auto overflow-y-hidden p-3 gap-3 items-start scrollbar-trello">
                <SortableContext items={orderedLists.map(l => l.id)} strategy={horizontalListSortingStrategy}>
                    {orderedLists.map((list) => (
                        <ListColumn key={list.id} list={list} />
                    ))}
                </SortableContext>
                <AddListButton boardId={boardId} />
                <div className="w-1 px-4 shrink-0" /> {/* Extra spacing at end */}
            </div>

            <DragOverlay dropAnimation={{
                sideEffects: defaultDropAnimationSideEffects({
                    styles: {
                        active: {
                            opacity: '0.5',
                        },
                    },
                }),
            }}>
                {activeList && (
                    <div className="opacity-80 rotate-3 scale-105 pointer-events-none">
                        <ListColumn list={activeList} />
                    </div>
                )}
                {activeCard && (
                    <div className="opacity-80 rotate-3 scale-105 shadow-2xl pointer-events-none">
                        <CardTile card={activeCard} />
                    </div>
                )}
            </DragOverlay>
        </DndContext>
    );
};

export default BoardCanvas;
