import { Product } from './product';

export class Cart {
    private items: Product[] = [];

    add(item: Product): void {
        this.items.push(item);
    }

    getAll(): Product[] {
        return [...this.items];
    }

    calculateTotalCost(): number {
        return this.items.reduce((total, item) => total + item.price, 0);
    }

    calculateTotalCostWithDiscount(discount: number): number {
        if (discount < 0 || discount > 100) {
            throw new Error('Discount must be between 0 and 100');
        }
        const total = this.calculateTotalCost();
        return total * (1 - discount / 100);
    }

    removeById(id: number): void {
        const index = this.items.findIndex(item => item.id === id);
        if (index !== -1) {
            this.items.splice(index, 1);
        }
    }

    clear(): void {
        this.items = [];
    }

    getItemCount(): number {
        return this.items.length;
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }
}