import { Product } from './product';

export class Movie implements Product {
    constructor(
        public id: number,
        public name: string,
        public price: number,
        public year: number,
        public country: string,
        public tagline: string,
        public genre: string[],
        public duration: number,
        public discount?: number
    ) {}

    getDiscountedPrice(): number {
        if (this.discount) {
            return this.price * (1 - this.discount / 100);
        }
        return this.price;
    }
}