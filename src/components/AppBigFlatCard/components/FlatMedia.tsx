import Image from "next/image";
import React from "react";
import {ImagesType} from "@/types/FlatType";

type FlatMediaPropsType = {
  images: ImagesType[];
};

export const FlatMedia = ({images}: FlatMediaPropsType) => {
  return (
    <div>
      <Image src={images[0].url} width={350} height={300}
             alt={images[0].flatId + 'flat image'}/>
    </div>
  )
};
