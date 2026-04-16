import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as cardsApi from '../api/cards.api';
import * as labelsApi from '../api/labels.api';

export const useCard = (id: string | null, initialData?: any) => {
    return useQuery({
        queryKey: ['card', id],
        queryFn: () => cardsApi.getCard(id!),
        enabled: !!id,
        initialData,
    });
};

export const useCreateCard = (boardId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: cardsApi.createCard,
        onMutate: async (newCard) => {
            // Cancel outgoing refetches
            await queryClient.cancelQueries({ queryKey: ['board', boardId] });

            // Snapshot the previous value
            const previousBoard = queryClient.getQueryData<any>(['board', boardId]);

            // Optimistically update
            if (previousBoard) {
                queryClient.setQueryData(['board', boardId], {
                    ...previousBoard,
                    lists: previousBoard.lists.map((list: any) =>
                        list.id === newCard.listId
                            ? {
                                ...list,
                                cards: [
                                    ...list.cards,
                                    {
                                        id: 'temp-card-' + Date.now(),
                                        title: newCard.title,
                                        position: list.cards.length + 1,
                                        listId: newCard.listId,
                                        labels: [],
                                        members: []
                                    }
                                ]
                            }
                            : list
                    )
                });
            }

            return { previousBoard };
        },
        onError: (_err, _newCard, context) => {
            if (context?.previousBoard) {
                queryClient.setQueryData(['board', boardId], context.previousBoard);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['board', boardId] });
        },
    });
};

export const useUpdateCard = (boardId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: any }) => {
            if (id.startsWith('temp-card-')) return Promise.resolve(null);
            return cardsApi.updateCard(id, data);
        },
        onMutate: async ({ id, data }) => {
            if (id.startsWith('temp-card-')) return {};

            // Cancel any outgoing refetches (so they don't overwrite our optimistic update)
            await queryClient.cancelQueries({ queryKey: ['card', id] });
            await queryClient.cancelQueries({ queryKey: ['board', boardId] });

            // Snapshot the previous value
            const previousCard = queryClient.getQueryData(['card', id]);
            const previousBoard = queryClient.getQueryData(['board', boardId]);

            // Optimistically update to the new value
            if (previousCard) {
                queryClient.setQueryData(['card', id], (old: any) => ({ ...old, ...data }));
            }

            if (previousBoard) {
                queryClient.setQueryData(['board', boardId], (old: any) => {
                    if (!old || !old.lists) return old;
                    const newLists = old.lists.map((list: any) => ({
                        ...list,
                        cards: list.cards?.map((card: any) =>
                            card.id === id ? { ...card, ...data } : card
                        )
                    }));
                    return { ...old, lists: newLists };
                });
            }

            return { previousCard, previousBoard };
        },
        onError: (_err, { id }, context) => {
            if (context?.previousCard) {
                queryClient.setQueryData(['card', id], context.previousCard);
            }
            if (context?.previousBoard) {
                queryClient.setQueryData(['board', boardId], context.previousBoard);
            }
        },
        onSettled: (_data, _error, { id }) => {
            queryClient.invalidateQueries({ queryKey: ['card', id] });
            queryClient.invalidateQueries({ queryKey: ['board', boardId] });
        },
    });
};

export const useDeleteCard = (boardId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: cardsApi.deleteCard,
        onMutate: async (id: string) => {
            // Cancel outgoing refetches for both the board and the specific card
            await queryClient.cancelQueries({ queryKey: ['board', boardId] });
            await queryClient.cancelQueries({ queryKey: ['card', id] });

            // Snapshot the previous board state
            const previousBoard = queryClient.getQueryData<any>(['board', boardId]);

            // Optimistically update the board to remove the card from all possible lists
            if (previousBoard) {
                queryClient.setQueryData(['board', boardId], (old: any) => {
                    if (!old || !old.lists) return old;
                    return {
                        ...old,
                        lists: old.lists.map((list: any) => ({
                            ...list,
                            cards: list.cards?.filter((card: any) => card.id !== id)
                        }))
                    };
                });
            }

            // Also clear the individual card query data
            queryClient.setQueryData(['card', id], undefined);

            return { previousBoard };
        },
        onError: (_err, _id, context) => {
            if (context?.previousBoard) {
                queryClient.setQueryData(['board', boardId], context.previousBoard);
            }
        },
        onSettled: (_data, _error, id) => {
            queryClient.invalidateQueries({ queryKey: ['board', boardId] });
            queryClient.invalidateQueries({ queryKey: ['card', id] });
        },
    });
};

// Labels
export const useAddLabel = (boardId: string, cardId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (labelId: string) => cardsApi.addLabel(cardId, labelId),
        onMutate: async (labelId) => {
            await queryClient.cancelQueries({ queryKey: ['card', cardId] });
            await queryClient.cancelQueries({ queryKey: ['board', boardId] });

            const previousCard = queryClient.getQueryData(['card', cardId]);
            const previousBoard = queryClient.getQueryData(['board', boardId]);
            const allLabels = queryClient.getQueryData(['labels']) as any[];
            const labelToAdd = allLabels?.find(l => l.id === labelId);

            if (previousCard && labelToAdd) {
                queryClient.setQueryData(['card', cardId], (old: any) => ({
                    ...old,
                    labels: [...(old.labels || []), { label: labelToAdd }]
                }));
            }

            if (previousBoard && labelToAdd) {
                queryClient.setQueryData(['board', boardId], (old: any) => {
                    if (!old || !old.lists) return old;
                    const newLists = old.lists.map((list: any) => ({
                        ...list,
                        cards: list.cards?.map((card: any) =>
                            card.id === cardId
                                ? { ...card, labels: [...(card.labels || []), { label: labelToAdd }] }
                                : card
                        )
                    }));
                    return { ...old, lists: newLists };
                });
            }

            return { previousCard, previousBoard };
        },
        onError: (_err, _labelId, context) => {
            if (context?.previousCard) {
                queryClient.setQueryData(['card', cardId], context.previousCard);
            }
            if (context?.previousBoard) {
                queryClient.setQueryData(['board', boardId], context.previousBoard);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['card', cardId] });
            queryClient.invalidateQueries({ queryKey: ['board', boardId] });
        },
    });
};

export const useRemoveLabel = (boardId: string, cardId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (labelId: string) => cardsApi.removeLabel(cardId, labelId),
        onMutate: async (labelId) => {
            await queryClient.cancelQueries({ queryKey: ['card', cardId] });
            await queryClient.cancelQueries({ queryKey: ['board', boardId] });

            const previousCard = queryClient.getQueryData(['card', cardId]);
            const previousBoard = queryClient.getQueryData(['board', boardId]);

            if (previousCard) {
                queryClient.setQueryData(['card', cardId], (old: any) => ({
                    ...old,
                    labels: old.labels?.filter((l: any) => l.label.id !== labelId)
                }));
            }

            if (previousBoard) {
                queryClient.setQueryData(['board', boardId], (old: any) => {
                    if (!old || !old.lists) return old;
                    const newLists = old.lists.map((list: any) => ({
                        ...list,
                        cards: list.cards?.map((card: any) =>
                            card.id === cardId
                                ? { ...card, labels: card.labels?.filter((l: any) => l.label.id !== labelId) }
                                : card
                        )
                    }));
                    return { ...old, lists: newLists };
                });
            }

            return { previousCard, previousBoard };
        },
        onError: (_err, _labelId, context) => {
            if (context?.previousCard) {
                queryClient.setQueryData(['card', cardId], context.previousCard);
            }
            if (context?.previousBoard) {
                queryClient.setQueryData(['board', boardId], context.previousBoard);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['card', cardId] });
            queryClient.invalidateQueries({ queryKey: ['board', boardId] });
        },
    });
};

// Members
export const useAssignMember = (boardId: string, cardId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (memberId: string) => cardsApi.assignMember(cardId, memberId),
        onMutate: async (memberId) => {
            await queryClient.cancelQueries({ queryKey: ['card', cardId] });
            await queryClient.cancelQueries({ queryKey: ['board', boardId] });

            const previousCard = queryClient.getQueryData(['card', cardId]);
            const previousBoard = queryClient.getQueryData(['board', boardId]);
            const allMembers = queryClient.getQueryData(['members']) as any[];
            const memberToAssign = allMembers?.find(m => m.id === memberId);

            if (previousCard && memberToAssign) {
                queryClient.setQueryData(['card', cardId], (old: any) => ({
                    ...old,
                    members: [...(old.members || []), { member: memberToAssign, memberId }]
                }));
            }

            if (previousBoard && memberToAssign) {
                queryClient.setQueryData(['board', boardId], (old: any) => {
                    if (!old || !old.lists) return old;
                    const newLists = old.lists.map((list: any) => ({
                        ...list,
                        cards: list.cards?.map((card: any) =>
                            card.id === cardId
                                ? { ...card, members: [...(card.members || []), { member: memberToAssign, memberId }] }
                                : card
                        )
                    }));
                    return { ...old, lists: newLists };
                });
            }

            return { previousCard, previousBoard };
        },
        onError: (_err, _memberId, context) => {
            if (context?.previousCard) {
                queryClient.setQueryData(['card', cardId], context.previousCard);
            }
            if (context?.previousBoard) {
                queryClient.setQueryData(['board', boardId], context.previousBoard);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['card', cardId] });
            queryClient.invalidateQueries({ queryKey: ['board', boardId] });
        },
    });
};

export const useUnassignMember = (boardId: string, cardId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (memberId: string) => cardsApi.unassignMember(cardId, memberId),
        onMutate: async (memberId) => {
            await queryClient.cancelQueries({ queryKey: ['card', cardId] });
            await queryClient.cancelQueries({ queryKey: ['board', boardId] });

            const previousCard = queryClient.getQueryData(['card', cardId]);
            const previousBoard = queryClient.getQueryData(['board', boardId]);

            if (previousCard) {
                queryClient.setQueryData(['card', cardId], (old: any) => ({
                    ...old,
                    members: old.members?.filter((m: any) => m.memberId !== memberId)
                }));
            }

            if (previousBoard) {
                queryClient.setQueryData(['board', boardId], (old: any) => {
                    if (!old || !old.lists) return old;
                    const newLists = old.lists.map((list: any) => ({
                        ...list,
                        cards: list.cards?.map((card: any) =>
                            card.id === cardId
                                ? { ...card, members: card.members?.filter((m: any) => m.memberId !== memberId) }
                                : card
                        )
                    }));
                    return { ...old, lists: newLists };
                });
            }

            return { previousCard, previousBoard };
        },
        onError: (_err, _memberId, context) => {
            if (context?.previousCard) {
                queryClient.setQueryData(['card', cardId], context.previousCard);
            }
            if (context?.previousBoard) {
                queryClient.setQueryData(['board', boardId], context.previousBoard);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['card', cardId] });
            queryClient.invalidateQueries({ queryKey: ['board', boardId] });
        },
    });
};

// Checklist
export const useAddChecklistItem = (cardId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (text: string) => cardsApi.addChecklistItem(cardId, text),
        onMutate: async (text) => {
            await queryClient.cancelQueries({ queryKey: ['card', cardId] });
            const previousCard = queryClient.getQueryData(['card', cardId]);

            if (previousCard) {
                const tempId = Math.random().toString(36).substring(7);
                queryClient.setQueryData(['card', cardId], (old: any) => ({
                    ...old,
                    checklistItems: [...(old.checklistItems || []), { id: tempId, text, done: false, position: (old.checklistItems?.length || 0) + 1, cardId }]
                }));
            }
            return { previousCard };
        },
        onError: (_err, _text, context) => {
            if (context?.previousCard) {
                queryClient.setQueryData(['card', cardId], context.previousCard);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['card', cardId] });
        },
    });
};

export const useUpdateChecklistItem = (cardId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ itemId, data }: { itemId: string; data: any }) => cardsApi.updateChecklistItem(cardId, itemId, data),
        onMutate: async ({ itemId, data }) => {
            await queryClient.cancelQueries({ queryKey: ['card', cardId] });
            const previousCard = queryClient.getQueryData(['card', cardId]);

            if (previousCard) {
                queryClient.setQueryData(['card', cardId], (old: any) => ({
                    ...old,
                    checklistItems: old.checklistItems?.map((item: any) =>
                        item.id === itemId ? { ...item, ...data } : item
                    )
                }));
            }
            return { previousCard };
        },
        onError: (_err, _variables, context) => {
            if (context?.previousCard) {
                queryClient.setQueryData(['card', cardId], context.previousCard);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['card', cardId] });
        },
    });
};

export const useDeleteChecklistItem = (cardId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (itemId: string) => cardsApi.deleteChecklistItem(cardId, itemId),
        onMutate: async (itemId) => {
            await queryClient.cancelQueries({ queryKey: ['card', cardId] });
            const previousCard = queryClient.getQueryData(['card', cardId]);

            if (previousCard) {
                queryClient.setQueryData(['card', cardId], (old: any) => ({
                    ...old,
                    checklistItems: old.checklistItems?.filter((item: any) => item.id !== itemId)
                }));
            }
            return { previousCard };
        },
        onError: (_err, _itemId, context) => {
            if (context?.previousCard) {
                queryClient.setQueryData(['card', cardId], context.previousCard);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['card', cardId] });
        },
    });
};

export const useLabels = () => {
    return useQuery({
        queryKey: ['labels'],
        queryFn: labelsApi.getLabels,
    });
};
