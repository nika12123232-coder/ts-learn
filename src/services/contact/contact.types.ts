import type { MetaResponse } from "../service.types";

export type Contact = {
  id: number;
  name: string;
  phoneNumber: string;
  email: string;
  address: string;
  status: boolean;
};

export type ContactForm = Omit<Contact, "id">;
export type ContactForm2 = {
  name: string;
  phoneNumber: string;
  email: string;
  address: string;
  status: boolean;
};
export type ContactUpdateForm = Partial<Contact>;

export type ContactUpdateForm2 = {
  i?: number;
  name?: string;
  phoneNumber?: string;
  email?: string;
  address?: string;
  status?: boolean;
};
export type ContactResponse = {
  meta: MetaResponse;
  items: Contact[];
};
