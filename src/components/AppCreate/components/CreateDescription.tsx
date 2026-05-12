import React from 'react';
import {Input} from 'antd';
import {useFlatStore} from "@/store/flatStore";

const {TextArea} = Input;

export const CreateDescription = () => {
  const {flat, updateFlat} = useFlatStore();

  return (
    <TextArea
      rows={10}
      value={flat.description}
      onChange={(e) => updateFlat({description: e.target.value})}
      placeholder='Введите подробное описание для вашего объявления!'
    />
  )
};
