import {api} from "@/api/api";

export const getFacilities = async () => {
  const res = await api.get(`/facilities`);

  return res.data;
};
