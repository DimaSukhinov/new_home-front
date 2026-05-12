import React, {useEffect, useState} from 'react';
import {Select} from "antd";
import {getFacilities} from "@/api/requests/FacilitiesApi";
import {useFlatStore} from "@/store/flatStore";

export const CreateFacilities = () => {
  const {flat, updateFlat} = useFlatStore();
  const [facilities, setFacilities] = useState([]);
  const [selectedFacilities, setSelectedFacilities] = useState<number[]>(flat.facilityIds);

  const fetchFacilities = async () => {
    try {
      const response = await getFacilities();
      const formattedData = (response.data || response).map((item: {
        id: number;
        name: string
      }) => ({
        value: item.id,
        label: item.name
      }));
      setFacilities(formattedData);
    } catch (err) {
      console.error('Error fetching facilities:', err);
    }
  };

  useEffect(() => {
    fetchFacilities();
  }, []);

  useEffect(() => {
    updateFlat({facilityIds: selectedFacilities})
  }, [selectedFacilities, updateFlat]);

  return (
    <div>
      <Select
        size='large'
        mode="multiple"
        value={selectedFacilities}
        style={{width: '100%'}}
        onChange={setSelectedFacilities}
        placeholder="Выберите подходящие удобства"
        options={facilities}
      />
    </div>
  )
};
