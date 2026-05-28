import { Item } from "../types/item";

// Mock de datos en memoria

let itemsMock: Item[] = [{
    id: "1",
    title: "Primer ítem",
    description: "Descripción del primer ítem",
    priority: "media"
},
{
    id: "2",
    title: "Segundo ítem",
    description: "Descripción del segundo ítem",
    priority: "alta"
}];
// Simula la latencia de red 
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

// Export API

export async function getItems(): Promise<Item[]> {
    await delay(500); // Simula latencia
    return itemsMock;
}

export async function getItem(id: string): Promise<Item | undefined> {
    await delay(500); // Simula latencia
    return itemsMock.find(i => i.id === id);
}
export async function createItem(
    data: Omit<Item, "id">
): Promise<void> {
    await delay(150);
    const newItem: Item = {
        id: (Date.now() + Math.random()).toString(),
        ...data,
    };
    itemsMock.push(newItem);
}
export async function updateItem(
  id: string,
  data: Partial<Item>
): Promise<void> {
  await delay(150);
  itemsMock = itemsMock.map(i => (i.id === id ? { ...i, ...data } : i));
}
export async function deleteItem(id: string): Promise<void> {
  await delay(150);
  itemsMock = itemsMock.filter(i => i.id !== id);
}