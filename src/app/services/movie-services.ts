import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';
import { Movie } from '../models/movie-model';

@Injectable({
  providedIn: 'root',
})
export class MovieServices {
  constructor(private httpClient: HttpClient) {}

  get(): Observable<Movie[]> {
    return this.httpClient.get<Movie[]>('mock-data/movie-data.json').pipe(
      catchError((error) => {
        console.error('Error loading movies:', error);
        return of([]);
      })
    );
  }
}
