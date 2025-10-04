import { Component, Input } from '@angular/core';
import { Movie } from '../models/movie-model';
import { MovieCard } from '../movie-card/movie-card';
import { CommonModule } from '@angular/common';
import { Notfound } from '../notfound/notfound';
import { SortByPipe } from '../pipes/sort-by.pipe';

@Component({
  selector: 'app-movie-catalog',
  imports: [MovieCard, CommonModule, Notfound, SortByPipe],
  templateUrl: './movie-catalog.html',
  styleUrl: './movie-catalog.css',
})
export class MovieCatalog {
  @Input({ required: true }) movies!: Movie[];
  @Input() view: 'grid' | 'list' = 'grid';
  @Input() sort: string = '';
}
