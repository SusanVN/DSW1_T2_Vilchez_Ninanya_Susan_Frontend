import api from './api';
import type { 
  Loan, 
  CreateLoanDto, 
  MessageResponse 
} from '../types';

export const loanService = {

  getActive: async (): Promise<Loan[]> => {
    const response = await api.get('/Loan/Active');
    return response.data;
  },

  create: async (data: CreateLoanDto): Promise<Loan> => {
    const response = await api.post('/Loan', data);
    return response.data;
  },

  returnLoan: async (id: number): Promise<void> => {
    await api.put(`/Loan/${id}/Return`);
  }
};
