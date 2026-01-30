export type Product = {
  id: number;
  gender: string;
  name: {first:string , last: string};
  picture: {medium: string};
  email: string;
  location: {country: string};
  results: number;
};

export type PaginatedResponse<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};