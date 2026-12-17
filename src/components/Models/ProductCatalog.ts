import { Item } from '../../types/index';

export class ProductCatalog {
    private itemsArray: Item[] = [];
    private itemCardId: string | null = null;

    // Сохраняем массив товаров в каталоге
    setItemsArray(items: Item[]): void {
        this.itemsArray = items;

        // Сбрасываем выбор, если товара больше нет в каталоге
        if (this.itemCardId !== null && !this.getItem(this.itemCardId)) {
            this.itemCardId = null;
        }
    }

    // Получаем массив товаров
    getItemsArray(): Item[] {
        return this.itemsArray;
    }

    // Получаем товар по ID
    getItem(id: string): Item | undefined {
        return this.itemsArray.find(item => item.id === id);
    }

    // Сохраняем ID выбранного товара
    setItemCard(item: Item): void {
        this.itemCardId = item.id;
    }

    // Получаем выбранный товар из актуального каталога
    getItemCard(): Item | null {
        if (this.itemCardId === null) {
            return null;
        }

        return this.getItem(this.itemCardId) ?? null;
    }
}