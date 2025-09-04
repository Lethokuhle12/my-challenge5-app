export interface User {
  id: string;
  name: string;
  surname: string;
  cell: string;
  email: string;
  password: string; 
}

export interface ListItem {
  id: string;
  name: string;
  quantity: number;
  notes?: string;
  category?: string;
  image?: string; 
  dateAdded: string;
}

export interface ShoppingList {
  id: string;
  title: string;
  items: ListItem[];
  ownerId: string;
  dateCreated: string;
}
