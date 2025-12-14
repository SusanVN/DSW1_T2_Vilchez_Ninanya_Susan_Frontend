import api from './api';
import type { 
  Book, 
  CreateBookDto, 
  UpdateBookDto, 
  DecommissionBookDto, 
  MessageResponse 
} from '../types';

export const bookService = {


  getAll: async (): Promise<Book[]> => {
    const response = await api.get('/Book');
    return response.data;
  },

  getById: async (id: number): Promise<Book> => {
    const response = await api.get(`/Book/${id}`);
    return response.data;
  },

  create: async (data: CreateBookDto): Promise<Book> => {
    const response = await api.post('/Book', data);
    return response.data;
  },

  update: async (id: number, data: UpdateBookDto): Promise<Book> => {
    const response = await api.put(`/Book/${id}`, data);
    return response.data;
  },

  decommission: async (
    id: number, 
    data: DecommissionBookDto
  ): Promise<MessageResponse> => {
    const response = await api.post(`/Book/${id}/baja`, data);
    return response.data;
  }
};