import { SortByPipe } from './sort-by.pipe';

describe('SortByPipe', () => {
  let pipe: SortByPipe;

  beforeEach(() => {
    pipe = new SortByPipe();
  });

  it('should create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should sort array by string property ascending', () => {
    const array = [{ title: 'Zebra' }, { title: 'Apple' }, { title: 'Mango' }];
    const result = pipe.transform(array, 'title');
    expect(result[0].title).toBe('Apple');
    expect(result[2].title).toBe('Zebra');
  });

  it('should sort array by number property ascending', () => {
    const array = [{ rating: 5 }, { rating: 2 }, { rating: 8 }];
    const result = pipe.transform(array, 'rating');
    expect(result[0].rating).toBe(2);
    expect(result[2].rating).toBe(8);
  });

  it('should sort array descending with - prefix', () => {
    const array = [{ rating: 5 }, { rating: 2 }, { rating: 8 }];
    const result = pipe.transform(array, '-rating');
    expect(result[0].rating).toBe(8);
    expect(result[2].rating).toBe(2);
  });

  it('should return original array if sortKey is empty', () => {
    const array = [{ title: 'B' }, { title: 'A' }];
    const result = pipe.transform(array, '');
    expect(result).toEqual(array);
  });

  it('should handle null or undefined array', () => {
    expect(pipe.transform(null as any, 'title')).toBeNull();
    expect(pipe.transform(undefined as any, 'title')).toBeUndefined();
  });
});
