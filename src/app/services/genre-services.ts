import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';
import { Genre } from '../models/genre-model';

@Injectable({
  providedIn: 'root',
})
export class GenreServices {
  constructor(private httpClient: HttpClient) {}

  get(): Observable<Genre[]> {
    return this.httpClient.get<Genre[]>('mock-data/genre-data.json').pipe(
      catchError((error) => {
        console.error('Error loading genres:', error);
        return of([]);
      })
    );
  }
}
