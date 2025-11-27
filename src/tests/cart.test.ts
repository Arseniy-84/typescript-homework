import { Cart } from '../cart';
import { Movie } from '../movie';
import { Book } from '../book';

describe('Cart', () => {
    let cart: Cart;
    let movie1: Movie;
    let movie2: Movie;
    let book: Book;

    beforeEach(() => {
        cart = new Cart();
        movie1 = new Movie(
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
        movie2 = new Movie(
            2,
            'Начало',
            450,
            2010,
            'США, Великобритания',
            'Твой разум - место преступления',
            ['фантастика', 'боевик', 'триллер'],
            148
        );
        book = new Book(3, '1984', 300, 'Джордж Оруэлл');
    });

    test('should add items to cart', () => {
        cart.add(movie1);
        cart.add(movie2);
        
        expect(cart.getAll()).toHaveLength(2);
        expect(cart.getItemCount()).toBe(2);
    });

    test('should calculate total cost without discount', () => {
        cart.add(movie1);
        cart.add(movie2);
        cart.add(book);
        
        const total = cart.calculateTotalCost();
        expect(total).toBe(500 + 450 + 300);
    });

    test('should calculate total cost with discount', () => {
        cart.add(movie1);
        cart.add(movie2);
        cart.add(book);
        
        const totalWithDiscount = cart.calculateTotalCostWithDiscount(10);
        const expectedTotal = (500 + 450 + 300) * 0.9;
        expect(totalWithDiscount).toBe(expectedTotal);
    });

    test('should throw error for invalid discount', () => {
        cart.add(movie1);
        
        expect(() => cart.calculateTotalCostWithDiscount(-10)).toThrow();
        expect(() => cart.calculateTotalCostWithDiscount(110)).toThrow();
    });

    test('should remove item by id', () => {
        cart.add(movie1);
        cart.add(movie2);
        cart.add(book);
        
        expect(cart.getAll()).toHaveLength(3);
        
        cart.removeById(2);
        
        expect(cart.getAll()).toHaveLength(2);
        expect(cart.getAll().find(item => item.id === 2)).toBeUndefined();
    });

    test('should not throw error when removing non-existent id', () => {
        cart.add(movie1);
        
        expect(() => {
            cart.removeById(999);
        }).not.toThrow();
        
        expect(cart.getAll()).toHaveLength(1);
    });

    test('should handle empty cart', () => {
        expect(cart.calculateTotalCost()).toBe(0);
        expect(cart.calculateTotalCostWithDiscount(10)).toBe(0);
        expect(cart.getAll()).toHaveLength(0);
        expect(cart.isEmpty()).toBe(true);
    });

    test('should clear cart', () => {
        cart.add(movie1);
        cart.add(movie2);
        
        expect(cart.isEmpty()).toBe(false);
        expect(cart.getAll()).toHaveLength(2);
        
        cart.clear();
        
        expect(cart.getAll()).toHaveLength(0);
        expect(cart.isEmpty()).toBe(true);
    });

    test('should return copy of items array', () => {
        cart.add(movie1);
        const items = cart.getAll();
        
        items.push(movie2);
        
        expect(cart.getItemCount()).toBe(1);
    });
});