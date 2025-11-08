import { create } from 'zustand';
import { createMMKV  } from 'react-native-mmkv';

const storage = new createMMKV ();

export const useCartStore = create((set, get) => ({
  items: JSON.parse(storage.getString('cart_items') || '[]'),

  addItem: (item) => {
    const items = [...get().items];
    console.log("items 12 ",items)
    const existing = items.find((i) => i.id === item.id);
    console.log("existing ",existing)
    if (existing) existing.qty += item.qty;
    else items.push({ ...item, qty: item.qty });

    storage.set('cart_items', JSON.stringify(items));
    set({ items });
    console.log("items 123 ",items)

  },

  updateQty: (id, qty) => {
    // const items = get().items.map((i) =>
    //   i.id === id ? { ...i, qty } : i
    // );
    const itemIndex=get().items.findIndex((i)=>
    i.id==id)
    const items=get().items
    if(itemIndex!=-1){
      items[itemIndex]={...items[itemIndex],qty}
    }
    const newitems=[...items]
    storage.set('cart_items', JSON.stringify(items));
    set({ items:newitems });
  },

  removeItem: (id) => {
    const items = get().items.filter((i) => i.id !== id);
    storage.set('cart_items', JSON.stringify(items));
    set({ items });
  },

  clear: () => {
    storage.remove('cart_items');
    set({ items: [] });
  },
}));
