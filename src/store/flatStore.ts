import {create} from 'zustand';
import {Flat, Location, Parameters} from "@/types/flatStoreType";

type FlatStore = {
  flat: Flat;
  updateFlat: (partialFlat: Partial<Flat>) => void;
  updateLocation: (location: Partial<Location>) => void;
  updateParameters: (parameters: Partial<Parameters>) => void;
  reset: () => void;
};

const initialState: Flat = {
  slug: '',
  price: 0,
  description: '',
  location: {
    city: '',
    address: '',
    area: 'Фрунзенский',
    metroStation: 'Пушкинская',
    metroLine: 'red',
    latitude: 53.902735,
    longitude: 27.555691,
  },
  parameters: {
    rooms: 0,
    square: 0,
    livingSquare: 0,
    kitchenSquare: 0,
    deposit: 0,
    prepayment: 0,
    utilityBills: true,
    balconyNum: 0,
    liftNum: 0,
    wasteChute: false,
    floor: 1,
    maxFloor: 1,
    toilet: 'join',
    renovation: 'cosmetic',
  },
  images: [],
  facilityIds: [],
};

export const useFlatStore = create<FlatStore>()(
  (set) => ({
      flat: initialState,
      updateFlat: (partialFlat) =>
        set((state) => ({flat: {...state.flat, ...partialFlat}})),
      updateLocation: (location) =>
        set((state) => ({
          flat: {...state.flat, location: {...state.flat.location, ...location}},
        })),
      updateParameters: (parameters) =>
        set((state) => ({
          flat: {...state.flat, parameters: {...state.flat.parameters, ...parameters}},
        })),
      reset: () => ({flat: initialState}),
    }
  )
);
