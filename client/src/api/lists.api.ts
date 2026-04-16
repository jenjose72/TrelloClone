import axiosClient from './axiosClient';
import type { List } from '../types';

export const createList = (data: { boardId: string; title: string }) =>
    axiosClient.post<{ data: List }>('/lists', data).then(r => r.data.data);

export const updateList = (id: string, data: { title?: string; position?: number }) =>
    axiosClient.patch<{ data: List }>(`/lists/${id}`, data).then(r => r.data.data);

export const updateListPosition = (id: string, position: number) =>
    axiosClient.patch<{ data: List }>(`/lists/${id}/position`, { position }).then(r => r.data.data);

export const deleteList = (id: string) =>
    axiosClient.delete(`/lists/${id}`).then(r => r.data);
