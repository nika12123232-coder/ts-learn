export type MetaResponse = {
  total_items: number;
  total_pages: number;
  current_page: number;
  per_page: number;
  remaining_count: number;
};
export type SearchParams = {
  id?: number | string;
  page?: number | string;
  limit?: number | string;
  name?: string;
  email?: string;
  status?: boolean;
  phoneNumber?: string;
};
