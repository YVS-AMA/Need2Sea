export interface CadetTask {
    id: string;
    title: string;
    description?: string;
    status: string;
    completed: boolean;
    isFavorite?: boolean;
    startDate?: Date;
    category?: string;
    priority?: number;
}

export type TaskFilterType = 'all' | 'started' | 'finished' | 'signed' | 'undone';

