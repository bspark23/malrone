import { ApiService, withQuery } from './api.service';

export interface ContactSubmission {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  createdAt?: string;
  status?: 'new' | 'read' | 'replied' | 'archived';
}

export interface ContactListResponse {
  contacts: ContactSubmission[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const contactAPI = {
  // Submit contact form
  submitContact: async (data: {
    name: string;
    email: string;
    phone?: string;
    subject: string;
    message: string;
  }): Promise<{ success: boolean; message: string }> => {
    return ApiService.request<{ success: boolean; message: string }>('/contact', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Get contact submissions (admin only)
  getContacts: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
  }): Promise<ContactListResponse> => {
    const endpoint = withQuery('/contacts', params);
    return ApiService.request<ContactListResponse>(endpoint);
  },

  // Update contact status (admin only)
  updateContactStatus: async (
    id: string,
    status: 'new' | 'read' | 'replied' | 'archived'
  ): Promise<ContactSubmission> => {
    return ApiService.request<ContactSubmission>(`/contacts/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },

  // Delete contact (admin only)
  deleteContact: async (id: string): Promise<{ success: boolean }> => {
    return ApiService.request<{ success: boolean }>(`/contacts/${id}`, {
      method: 'DELETE',
    });
  },
};
