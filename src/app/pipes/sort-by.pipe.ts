import { Pipe, PipeTransform } from '@angular/core';
import { Movie } from '../models/movie-model';

@Pipe({
  name: 'sortBy',
  standalone: true,
})
export class SortByPipe implements PipeTransform {
  transform(array: Movie[], sortKey: string): Movie[] {
    if (!array || !sortKey) {
      return array;
    }

    let key: string;
    let isDescending: boolean;

    if (sortKey.startsWith('-')) {
      isDescending = true;
      key = sortKey.substring(1);
    } else if (sortKey.includes('-')) {
      const parts = sortKey.split('-');
      key = parts[0];
      const direction = parts[1];
      isDescending = direction === 'desc' || direction === 'newest';
    } else {
      isDescending = false;
      key = sortKey;
    }

    return [...array].sort((a, b) => {
      const aValue = this.getNestedProperty(a, key);
      const bValue = this.getNestedProperty(b, key);

      if (aValue === null || aValue === undefined) return 1;
      if (bValue === null || bValue === undefined) return -1;

      let comparison = 0;
      if (aValue > bValue) {
        comparison = 1;
      } else if (aValue < bValue) {
        comparison = -1;
      }

      return isDescending ? comparison * -1 : comparison;
    });
  }

  private getNestedProperty(obj: any, path: string): any {
    return path.split('.').reduce((current, prop) => current?.[prop], obj);
  }
}
