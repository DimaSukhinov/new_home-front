import React, {useEffect, useState} from 'react';
import styles from '../styles.module.css';
import {AutoComplete, Input} from 'antd';
import {
  fetchCitySuggestions, fetchStreetSuggestions, popularCities, searchExactAddress
} from '@/utils/yandex-geocoder';
import {Suggestion} from "@/types/yandex-geocoder";
import {Map, Placemark, YMaps} from "@pbe/react-yandex-maps";
import {useFlatStore} from "@/store/flatStore";
import {Location} from "@/types/flatStoreType";

export const CreateLocation = () => {
  const {flat, updateLocation} = useFlatStore();

  const [city, setCity] = useState<string>(flat.location?.city || '');
  const [street, setStreet] = useState<string>(flat.location?.address?.split(',')[0]?.trim() || '');
  const [houseNum, setHouseNum] = useState<string>(flat.location?.address?.split(',')[1]?.trim() || '');
  const [mapZoom, setMapZoom] = useState<number>(8);
  const [citySuggestions, setCitySuggestions] = useState<Suggestion[]>([]);
  const [streetSuggestions, setStreetSuggestions] = useState<Suggestion[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<[number, number]>(
    flat.location?.latitude && flat.location?.longitude
      ? [flat.location.latitude, flat.location.longitude]
      : [53.902735, 27.555691]
  );

  useEffect(() => {
    const locationData: Location = {
      city: city,
      address: `${street}${houseNum ? `, ${houseNum}` : ''}`,
      area: flat.location?.area || 'Район',
      metroLine: flat.location?.metroLine || 'red',
      metroStation: flat.location?.metroStation || 'Пушкинская',
      latitude: selectedLocation[0],
      longitude: selectedLocation[1],
    };

    if (city && street && houseNum) {
      const timer = setTimeout(async () => {
        updateLocation(locationData);
      }, 1500);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city, street, houseNum, selectedLocation]);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (city && street && houseNum) {
        try {
          const location = await searchExactAddress(city, street, houseNum);

          if (location) {
            setSelectedLocation([location[1], location[0]]);
          }
        } catch (error) {
          console.error('Ошибка при поиске адреса:', error);
        }
      }
    }, 1800);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [houseNum]);

  const handleCitySearch = async (query: string) => {
    const suggestions = await fetchCitySuggestions(query);
    setCitySuggestions(suggestions);
  };

  const handleStreetSearch = async (query: string) => {
    if (!city) return;
    const suggestions = await fetchStreetSuggestions(city, query);
    setStreetSuggestions(suggestions);
  };

  const handleHouseNumChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^[0-9а-яА-Я]*$/.test(value)) {
      setHouseNum(value);
      setMapZoom(16);
    }
  };

  const handleSelect = (type: 'city' | 'street', value: string, option: Suggestion) => {
    if (type === 'city') {
      setCity(value);
      setMapZoom(11);
      setStreet('');
      setHouseNum('');
      setStreetSuggestions([]);
    } else {
      setHouseNum('');
      setStreet(value);
      setMapZoom(14);
    }

    if (option.data?.coordinates) {
      setSelectedLocation(option.data.coordinates);
    }
  };

  return (
    <>
      <div className={styles.locationInputs}>
        {/* ГОРОД */}
        <AutoComplete
          options={citySuggestions}
          onSearch={handleCitySearch}
          onSelect={(value, option) => handleSelect('city', value, option as Suggestion)}
          onFocus={() => !city && setCitySuggestions(popularCities)}
          placeholder="Начните вводить город"
          value={city}
          style={{width: '700px'}}
          onChange={setCity}
        >
          <Input.Search
            enterButton
            size="large"
            allowClear
          />
        </AutoComplete>

        {/* УЛИЦА */}
        <AutoComplete
          options={streetSuggestions}
          onSearch={handleStreetSearch}
          onSelect={(value, option) => handleSelect('street', value, option as Suggestion)}
          placeholder={city ? `Улица в ${city}` : 'Сначала выберите город'}
          value={street}
          onChange={setStreet}
          disabled={!city}
          style={{width: '700px'}}
        >
          <Input.Search
            enterButton
            size="large"
            allowClear
          />
        </AutoComplete>

        {/* ДОМ */}
        <Input
          placeholder={city && street ? 'Номер дома' : 'Сначала выберите город и улицу'}
          size="large"
          style={{width: '350px'}}
          value={houseNum}
          onChange={handleHouseNumChange}
          allowClear
          disabled={!city || !street}
        />
      </div>

      {/* КАРТА */}
      <div style={{flex: 1, marginTop: '16px'}}>
        <YMaps query={{apikey: process.env.NEXT_PUBLIC_YANDEX_API}}>
          <Map
            state={{center: selectedLocation, zoom: mapZoom}}
            width="750px"
            height="400px"
          >
            <Placemark
              geometry={selectedLocation}
              options={{
                preset: 'islands#blueHomeIcon',
                hideIconOnBalloonOpen: false
              }}
            />
          </Map>
        </YMaps>
      </div>
    </>
  );
};
