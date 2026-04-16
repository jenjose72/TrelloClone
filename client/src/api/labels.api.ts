import axiosClient from './axiosClient';
import type { Label } from '../types';

export const getLabels = () =>
    axiosClient.get<{ data: Label[] }>('/labels').then(r => r.data.data);
