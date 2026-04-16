import axiosClient from './axiosClient';
import type { Member } from '../types';

export const getMembers = () =>
    axiosClient.get<{ data: Member[] }>('/members').then(r => r.data.data);
