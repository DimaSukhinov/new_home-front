import {api} from '../api';
import {
  Complaint, ComplaintFilter, CreateComplaintDto, UpdateComplaintStatusDto
} from "@/types/Complaint";

export const createComplaint = async (data: CreateComplaintDto): Promise<Complaint> => {
  const {data: complaint} = await api.post<Complaint>('/complaints', data);
  return complaint;
};

export const fetchComplaints = async (filter?: ComplaintFilter): Promise<Complaint[]> => {
  const params = filter ? {isActive: filter.isActive?.toString()} : {};
  const {data} = await api.get<Complaint[]>('/complaints', {params});
  return data;
};

export const updateComplaintStatus = async (
  id: number, data: UpdateComplaintStatusDto
): Promise<Complaint> => {
  const {data: complaint} = await api.patch<Complaint>(`/complaints/${id}/status`, data);
  return complaint;
};

export const deleteComplaint = async (id: number): Promise<void> => {
  await api.delete(`/complaints/${id}`);
};
