import React, {useEffect, useState} from 'react';
import styles from '../styles.module.css';
import {Divider} from "antd";
import {AppBigFlatCard} from "@/components/AppBigFlatCard";
import {FlatType} from "@/types/FlatType";
import {getFlatBySlug} from "@/api/requests/FlatApi";

type FavouritesPropsType = {
  favouriteSlugs: string[];
};

export const ProfileFavourites = ({favouriteSlugs}: FavouritesPropsType) => {
  const [favoriteFlats, setFavoriteFlats] = useState<FlatType[]>([]);

  useEffect(() => {
    const fetchFavouriteFlats = async () => {
      try {
        const flatsPromises = favouriteSlugs.map(slug => getFlatBySlug(slug));
        const flats = await Promise.all(flatsPromises);
        setFavoriteFlats(flats);
      } catch (err) {
        console.error('Error fetching favorite flats:', err);
      }
    };

    if (favouriteSlugs.length > 0) {
      fetchFavouriteFlats();
    } else {
      setFavoriteFlats([]);
    }
  }, [favouriteSlugs]);
  console.log(favoriteFlats);
  return (
    <div className={styles.favouritesWrapper}>
      <h3>Избранное</h3>
      <Divider/>
      <div className={styles.favouritesHeader}>
        <div>Объявлений: {favoriteFlats.length}</div>
      </div>
      <div className={styles.favoritesFlats}>
        {favoriteFlats.map((flat) => <AppBigFlatCard key={flat.id} {...flat}/>)}
      </div>
    </div>
  );
};
