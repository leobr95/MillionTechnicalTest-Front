export type PropertyDto = {
  id: string;              // IdProperty
  idOwner: string;
  name: string;
  addressProperty: string;
  priceProperty: number;
  imageUrl: string;
};

export type Paged<T> = {
  page: number;
  pageSize: number;
  total: number;
  items: T[];
};
