import { Movie } from '../movie';

describe('Movie', () => {
    test('should create movie instance with all properties', () => {
        const movie = new Movie(
            1,
            'Интерстеллар',
            500,
            2014,
            'США, Великобритания',
            'Следующий шаг человечества станет величайшим',
            ['фантастика', 'драма', 'приключения'],
            169,
            10
        );

        expect(movie.id).toBe(1);
        expect(movie.name).toBe('Интерстеллар');
        expect(movie.price).toBe(500);
        expect(movie.year).toBe(2014);
        expect(movie.country).toBe('США, Великобритания');
        expect(movie.tagline).toBe('Следующий шаг человечества станет величайшим');
        expect(movie.genre).toEqual(['фантастика', 'драма', 'приключения']);
        expect(movie.duration).toBe(169);
        expect(movie.discount).toBe(10);
    });

    test('should calculate discounted price correctly', () => {
        const movieWithDiscount = new Movie(
            1,
            'Интерстеллар',
            500,
            2014,
            'США',
            'Тест',
            ['фантастика'],
            169,
            20
        );

        const movieWithoutDiscount = new Movie(
            2,
            'Начало',
            450,
            2010,
            'США',
            'Тест',
            ['фантастика'],
            148
        );

        expect(movieWithDiscount.getDiscountedPrice()).toBe(400);
        expect(movieWithoutDiscount.getDiscountedPrice()).toBe(450);
    });

    test('should handle zero discount', () => {
        const movie = new Movie(
            1,
            'Тест',
            100,
            2020,
            'Россия',
            'Тестовый слоган',
            ['драма'],
            120,
            0
        );

        expect(movie.getDiscountedPrice()).toBe(100);
    });
});