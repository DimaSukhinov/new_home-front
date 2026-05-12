import React from "react";
import {CreateLocation} from "@/components/AppCreate/components/CreateLocation";
import {Flat} from "@/types/flatStoreType";
import {CreateParams} from "@/components/AppCreate/components/CreateParams";
import {CreateFacilities} from "@/components/AppCreate/components/CreateFacilities";
import {CreateDescription} from "@/components/AppCreate/components/CreateDescription";
import {CreateMedia} from "@/components/AppCreate/components/CreateMedia";
import {CreateTerms} from "@/components/AppCreate/components/CreateTerms";

type stepsType = {
  title: string;
  content: React.ReactNode;
  validate: (flat: Flat) => boolean
}

export const steps: stepsType[] = [
  {
    title: 'Расположение',
    content: <CreateLocation/>,
    validate: (flat: Flat) => !!flat.location.city && !!flat.location.address && !!flat.location.latitude && !!flat.location.longitude,
  },
  {
    title: 'Параметры квартиры',
    content: <CreateParams/>,
    validate: (flat: Flat) => flat.parameters.square > 0
  },
  {
    title: 'Удобства',
    content: <CreateFacilities/>,
    validate: (flat: Flat) => flat.facilityIds.length > 1
  },
  {
    title: 'Описание',
    content: <CreateDescription/>,
    validate: (flat: Flat) => flat.description.length > 20
  },
  {
    title: 'Фотографии',
    content: <CreateMedia/>,
    validate: (flat: Flat) => flat.images.length >= 1
  },
  {
    title: 'Условия сделки',
    content: <CreateTerms/>,
    validate: (flat: Flat) => flat.price > 0
  },
];
