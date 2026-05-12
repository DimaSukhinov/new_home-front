import {Suggestion} from "@/types/yandex-geocoder";

const API_KEY = process.env.NEXT_PUBLIC_YANDEX_API;

if (!API_KEY) {
  throw new Error('Yandex API key is not defined');
}

export const searchExactAddress = async (city: string, street: string, houseNum: string) => {
  try {
    const response = await fetch(
      `https://geocode-maps.yandex.ru/1.x/?apikey=${API_KEY}&format=json&geocode=Беларусь,${city},${street},${houseNum}`
    );
    const data = await response.json();

    if (data) {
      return data.response.GeoObjectCollection.featureMember[0]?.GeoObject.Point.pos.split(' ').map(Number);
    }
  } catch (error) {
    console.error('Address search error:', error);
  }
};

export const fetchCitySuggestions = async (query: string): Promise<Suggestion[]> => {
  if (query.length < 2) return [];

  try {
    const response = await fetch(
      `https://geocode-maps.yandex.ru/1.x/?apikey=${API_KEY}&format=json&geocode=Беларусь,${query}&kind=locality&results=5`
    );
    const data = await response.json();

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    return data.response.GeoObjectCollection.featureMember.map((item) => {
      const [lon, lat] = item.GeoObject.Point.pos.split(' ').map(Number);
      return {
        value: item.GeoObject.name,
        label: `${item.GeoObject.name}, Беларусь`,
        data: {
          city: item.GeoObject.name,
          coordinates: [lat, lon]
        }
      };
    });
  } catch (error) {
    console.error('City search error:', error);
    return [];
  }
};

export const fetchStreetSuggestions = async (city: string, query: string): Promise<Suggestion[]> => {
  if (!city || query.length < 2) return [];

  try {
    const response = await fetch(
      `https://geocode-maps.yandex.ru/1.x/?apikey=${API_KEY}&format=json&geocode=Беларусь, ${city}, ${query}&kind=street&results=10`
    );
    const data = await response.json();

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    return data.response.GeoObjectCollection.featureMember.map((item) => {
      const [lon, lat] = item.GeoObject.Point.pos.split(' ').map(Number);
      return {
        value: item.GeoObject.name,
        label: `${item.GeoObject.name}, ${city}`,
        data: {
          city,
          street: item.GeoObject.name,
          coordinates: [lat, lon]
        }
      };
    });
  } catch (error) {
    console.error('Street search error:', error);
    return [];
  }
};

export const popularCities: Suggestion[] = [
  {value: 'Минск', label: 'Минск, Беларусь'},
  {value: 'Гродно', label: 'Гродно, Беларусь'},
  {value: 'Брест', label: 'Брест, Беларусь'},
  {value: 'Могилев', label: 'Могилев, Беларусь'},
  {value: 'Гомель', label: 'Гомель, Беларусь'},
  {value: 'Витебск', label: 'Витебск, Беларусь'},
];
