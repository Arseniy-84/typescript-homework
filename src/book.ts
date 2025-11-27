import { Product } from './product';

export class Book implements Product {
    constructor(
        public id: number,
        public name: string,
        public price: number,
        public author: string,
        public discount?: number
    ) {}
}