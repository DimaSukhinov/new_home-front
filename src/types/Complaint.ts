export interface Complaint {
  id: number;
  description: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  userId: number;
  flatId: number;
  user?: {
    id: number;
    name: string;
    email: string;
  };
  flat?: {
    id: number;
    slug: string;
    price: number;
    description: string;
  };
};

export interface CreateComplaintDto {
  flatId: number;
  description: string;
};

export interface UpdateComplaintStatusDto {
  isActive: boolean;
};

export interface ComplaintFilter {
  isActive?: boolean;
};
