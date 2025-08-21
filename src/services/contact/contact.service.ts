import { $authHost, $host } from "@/api";
import type { SearchParams } from "../service.types";
import type {
  Contact,
  ContactForm,
  ContactResponse,
  ContactUpdateForm,
} from "./contact.types";

export const ContactService = {
  getAll: async (params: SearchParams) => {
    const res = await $host.get<ContactResponse>("/contact", {
      params,
    });
    return res.data;
  },
  create: async (formData: ContactForm) => {
    const res = await $authHost.post("/contact", formData);
    return res.data;
  },
  getById: async (id: string | number) => {
    const res = await $host.get<Contact>(`/contact/${id}`);
    return res.data;
  },
  delete: async (id: number) => {
    const res = await $authHost.delete(`/contact/${id}`);
    return res.data;
  },
  update: async (formData: ContactUpdateForm) => {
    const { id, ...data } = formData;
    const res = await $authHost.patch(`/contact/${id}`, data);
    return res.data;
  },
};
