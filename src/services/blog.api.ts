import { ApiService, withQuery } from './api.service';

export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar?: string;
  };
  coverImage?: string;
  category?: string;
  tags?: string[];
  publishedAt: string;
  updatedAt: string;
  status: 'draft' | 'published' | 'archived';
}

export interface BlogListResponse {
  blogs: Blog[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CreateBlogInput {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar?: string;
  };
  coverImage?: string;
  category?: string;
  tags?: string[];
  status: 'draft' | 'published' | 'archived';
}

export interface UpdateBlogInput extends Partial<CreateBlogInput> {}

export const blogAPI = {
  // Get all blogs with pagination and filters
  getBlogs: async (params?: {
    page?: number;
    limit?: number;
    category?: string;
    status?: string;
    search?: string;
  }): Promise<BlogListResponse> => {
    const endpoint = withQuery('/blogs', params);
    return ApiService.request<BlogListResponse>(endpoint);
  },

  // Get single blog by slug
  getBlog: async (slug: string): Promise<Blog> => {
    return ApiService.request<Blog>(`/blogs/${slug}`);
  },

  // Create new blog (admin only)
  createBlog: async (blog: CreateBlogInput): Promise<Blog> => {
    return ApiService.request<Blog>('/blogs', {
      method: 'POST',
      body: JSON.stringify(blog),
    });
  },

  // Update blog (admin only)
  updateBlog: async (id: string, blog: UpdateBlogInput): Promise<Blog> => {
    return ApiService.request<Blog>(`/blogs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(blog),
    });
  },

  // Delete blog (admin only)
  deleteBlog: async (id: string): Promise<{ success: boolean }> => {
    return ApiService.request<{ success: boolean }>(`/blogs/${id}`, {
      method: 'DELETE',
    });
  },

  // Get blog categories
  getCategories: async (): Promise<string[]> => {
    return ApiService.request<string[]>('/blogs/categories');
  },
};
