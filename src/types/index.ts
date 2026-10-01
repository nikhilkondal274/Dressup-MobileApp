// Global type definitions for the application

export interface Product {
  id: number;
  name: string;
  price: string;
  image: any; // update to ImageSourcePropType later
  aiFit?: boolean;
}

export interface User {
  id: string;
  name: string;
  phone: string;
}
