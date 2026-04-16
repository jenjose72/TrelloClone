import axiosClient from './axiosClient';
import type { Card, ChecklistItem } from '../types';

export const getCard = (id: string) =>
    axiosClient.get<{ data: Card }>(`/cards/${id}`).then(r => r.data.data);

export const createCard = (data: { listId: string; title: string }) =>
    axiosClient.post<{ data: Card }>('/cards', data).then(r => r.data.data);

export const updateCard = (id: string, data: Partial<Card>) =>
    axiosClient.patch<{ data: Card }>(`/cards/${id}`, data).then(r => r.data.data);

export const deleteCard = (id: string) =>
    axiosClient.delete(`/cards/${id}`).then(r => r.data);

// Labels
export const addLabel = (cardId: string, labelId: string) =>
    axiosClient.post(`/cards/${cardId}/labels`, { labelId }).then(r => r.data.data);

export const removeLabel = (cardId: string, labelId: string) =>
    axiosClient.delete(`/cards/${cardId}/labels/${labelId}`).then(r => r.data);

// Members
export const assignMember = (cardId: string, memberId: string) =>
    axiosClient.post(`/cards/${cardId}/members`, { memberId }).then(r => r.data.data);

export const unassignMember = (cardId: string, memberId: string) =>
    axiosClient.delete(`/cards/${cardId}/members/${memberId}`).then(r => r.data);

// Checklist
export const addChecklistItem = (cardId: string, text: string) =>
    axiosClient.post<{ data: ChecklistItem }>(`/cards/${cardId}/checklist`, { text }).then(r => r.data.data);

export const updateChecklistItem = (cardId: string, itemId: string, data: Partial<ChecklistItem>) =>
    axiosClient.patch<{ data: ChecklistItem }>(`/cards/${cardId}/checklist/${itemId}`, data).then(r => r.data.data);

export const deleteChecklistItem = (cardId: string, itemId: string) =>
    axiosClient.delete(`/cards/${cardId}/checklist/${itemId}`).then(r => r.data);
