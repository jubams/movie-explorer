import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Genre } from '../models/genre-model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-filter-component',
  imports: [CommonModule],
  templateUrl: './filter-component.html',
  styleUrl: './filter-component.css',
})
export class FilterComponent {
  @Input({ required: true }) genres!: Genre[];
  @Output() filterEvent = new EventEmitter<string>();
  @Output() ratingEvent = new EventEmitter<number>();
  @Output() viewEvent = new EventEmitter<'grid' | 'list'>();
  @Output() sortEvent = new EventEmitter<string>();

  ratings: number[] = [5, 6, 7, 8, 9];
  selectedGenre: string | null = null;
  selectedRating: number | null = null;
  view: 'grid' | 'list' = 'grid';
  sort: string = 'rating-desc';

  constructor() {}

  getGenre(): Genre[] {
    return this.genres;
  }

  filterByGenre(genreId: string): void {
    if (this.selectedGenre === genreId) {
      genreId = '';
      this.selectedGenre = null;
      this.filterEvent.emit(genreId);
    } else {
      this.selectedGenre = genreId;
      this.filterEvent.emit(genreId);
    }
  }

  filterByRating(rating: number): void {
    if (this.selectedRating === rating) {
      rating = 0;
      this.selectedRating = null;
    } else {
      this.selectedRating = rating;
    }
    this.ratingEvent.emit(rating);
  }

  setView(view: 'grid' | 'list'): void {
    this.view = view;
    this.viewEvent.emit(view);
  }

  setSort(event: Event): void {
    const sort = (event.target as HTMLSelectElement).value;
    this.sort = sort;
    this.sortEvent.emit(sort);
  }
}
