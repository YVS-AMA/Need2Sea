export interface CadetTask {
    id: string;
    title: string;
    description?: string;
    status: string;
    completed: boolean;
    isFavorite?: boolean;
}