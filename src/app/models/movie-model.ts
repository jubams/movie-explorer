export interface Movie {
    id: string;
    title: string;
    year: number;
    genres: string[];
    rating: number;
    runtimeMin: number;
    summary: string;
    director: string;
    cast: string[];
    posterUrl: string;
}