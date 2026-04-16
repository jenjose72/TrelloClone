import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as boardsApi from '../api/boards.api';
import * as membersApi from '../api/members.api';

export const useBoards = () => {
    return useQuery({
        queryKey: ['boards'],
        queryFn: boardsApi.getBoards,
    });
};

export const useBoard = (id: string) => {
    return useQuery({
        queryKey: ['board', id],
        queryFn: () => boardsApi.getBoard(id),
        enabled: !!id,
    });
};

export const useCreateBoard = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: boardsApi.createBoard,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['boards'] });
        },
    });
};

export const useUpdateBoard = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: any }) => boardsApi.updateBoard(id, data),
        onMutate: async ({ id, data }) => {
            // Cancel outgoing refetches
            await queryClient.cancelQueries({ queryKey: ['board', id] });
            await queryClient.cancelQueries({ queryKey: ['boards'] });

            // Snapshot the previous values
            const previousBoard = queryClient.getQueryData(['board', id]);
            const previousBoards = queryClient.getQueryData<any[]>(['boards']);

            // Optimistically update
            if (previousBoard) {
                queryClient.setQueryData(['board', id], { ...previousBoard, ...data });
            }
            if (previousBoards) {
                queryClient.setQueryData(['boards'], previousBoards.map(b =>
                    b.id === id ? { ...b, ...data } : b
                ));
            }

            return { previousBoard, previousBoards };
        },
        onError: (_, { id }, context) => {
            if (context?.previousBoard) {
                queryClient.setQueryData(['board', id], context.previousBoard);
            }
            if (context?.previousBoards) {
                queryClient.setQueryData(['boards'], context.previousBoards);
            }
        },
        onSettled: (_, __, { id }) => {
            queryClient.invalidateQueries({ queryKey: ['board', id] });
            queryClient.invalidateQueries({ queryKey: ['boards'] });
        },
    });
};

export const useDeleteBoard = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: boardsApi.deleteBoard,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['boards'] });
        },
    });
};

export const useBoardMembers = () => {
    return useQuery({
        queryKey: ['members'],
        queryFn: membersApi.getMembers,
    });
};

export const useArchivedCards = (boardId: string) => {
    return useQuery({
        queryKey: ['board', boardId, 'archived'],
        queryFn: () => boardsApi.getArchivedCards(boardId),
        enabled: !!boardId,
    });
};
