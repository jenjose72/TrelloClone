import axiosClient from './axiosClient';
import type { Board } from '../types';

export const getBoards = () =>
    axiosClient.get<{ data: Board[] }>('/boards').then(r => r.data.data);

export const getBoard = (id: string) =>
    axiosClient.get<{ data: Board }>(`/boards/${id}`).then(r => r.data.data);

export const createBoard = (data: { title: string; background?: string }) =>
    axiosClient.post<{ data: Board }>('/boards', data).then(r => r.data.data);

export const updateBoard = (id: string, data: { title?: string; background?: string }) =>
    axiosClient.patch<{ data: Board }>(`/boards/${id}`, data).then(r => r.data.data);

export const deleteBoard = (id: string) =>
    axiosClient.delete(`/boards/${id}`).then(r => r.data);

export const getArchivedCards = (id: string) =>
    axiosClient.get<{ data: any[] }>(`/boards/${id}/archived`).then(r => r.data.data);
