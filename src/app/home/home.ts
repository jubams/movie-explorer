import { Component, OnInit } from '@angular/core';
import { Header } from '../header/header';
import { FilterComponent } from '../filter-component/filter-component';
import { Genre } from '../models/genre-model';
import { GenreServices } from '../services/genre-services';
import { MovieServices } from '../services/movie-services';
import { MovieCatalog } from '../movie-catalog/movie-catalog';
import { Movie } from '../models/movie-model';

@Component({
  selector: 'app-home',
  imports: [Header, FilterComponent, MovieCatalog],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  genreData: Genre[] = [];
  movieData: Movie[] = [];
  filteredMovies: Movie[] = [];
  view: 'grid' | 'list' = 'grid';
  sort: string = '';

  // Store selected filter criteria
  selectedGenreId: string = '';
  selectedMinRating: number = 0;

  constructor(private genreServices: GenreServices, private movieServices: MovieServices) {}

  ngOnInit(): void {
    this.genreServices.get().subscribe((data) => {
      this.genreData = data;
    });
    this.movieServices.get().subscribe((data) => {
      this.movieData = data;
      this.filteredMovies = data;
    });
  }

  private applyFilters(): void {
    let result = this.movieData;

    if (this.selectedGenreId !== '' && this.selectedGenreId !== null) {
      const genreName =
        this.genreData.find((genre) => genre.id === this.selectedGenreId)?.name || '';
      result = result.filter((movie) => movie.genres.includes(genreName));
    }

    // Apply rating filter
    if (this.selectedMinRating > 0) {
      result = result.filter((movie) => movie.rating >= this.selectedMinRating);
    }

    this.filteredMovies = result;
  }

  onGenreFilter(genreId: string): void {
    this.selectedGenreId = genreId;
    this.applyFilters();
  }

  onRatingFilter(rating: number): void {
    this.selectedMinRating = rating;
    this.applyFilters();
  }

  onViewChange(view: 'grid' | 'list'): void {
    this.view = view;
  }

  onSortChange(sort: string): void {
    this.sort = sort;
  }
}
