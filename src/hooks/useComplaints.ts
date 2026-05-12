import {useState, useEffect, useCallback} from 'react';
import {
  Complaint, ComplaintFilter, CreateComplaintDto, UpdateComplaintStatusDto
} from "@/types/Complaint";
import {
  createComplaint, deleteComplaint, fetchComplaints, updateComplaintStatus
} from "@/api/requests/ComplaintsApi";

export const useComplaints = (initialFilter?: ComplaintFilter) => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [filter, setFilter] = useState<ComplaintFilter | undefined>(initialFilter);

  const loadComplaints = useCallback(async () => {
    const data = await fetchComplaints(filter);
    setComplaints(data);
  }, [filter]);

  const addComplaint = useCallback(async (dto: CreateComplaintDto) => {
    try {
      const newComplaint = await createComplaint(dto);
      setComplaints(prev => [newComplaint, ...prev]);
      return newComplaint;
    } catch (err) {
      throw err instanceof Error ? err : new Error('Failed to create complaint');
    }
  }, []);

  const changeStatus = useCallback(async (id: number, dto: UpdateComplaintStatusDto) => {
    try {
      const updated = await updateComplaintStatus(id, dto);
      setComplaints(prev => prev.map(c => c.id === id ? {
        ...c,
        isActive: !c.isActive
      } : c));
      return updated;
    } catch (err) {
      throw err instanceof Error ? err : new Error('Failed to update complaint');
    }
  }, []);

  const removeComplaint = useCallback(async (id: number) => {
    try {
      await deleteComplaint(id);
      setComplaints(prev => prev.filter(c => c.id !== id));
    } catch (err) {
      throw err instanceof Error ? err : new Error('Failed to delete complaint');
    }
  }, []);

  useEffect(() => {
    loadComplaints();
  }, [loadComplaints]);

  return {
    complaints,
    filter,
    setFilter,
    addComplaint,
    changeStatus,
    removeComplaint,
    refresh: loadComplaints,
  };
};
