'use client'

import React, {useEffect, useState} from "react";
import styles from "./page.module.css";
import {AppBlockTitle} from "@/components/AppBlockTitle";
import {AppSmallFlatCard} from "@/components/AppSmallFlatCard";
import {FlatType} from "@/types/FlatType";
import {getAllFlats} from "@/api/requests/FlatApi";
import {AppAdBanner} from "@/components/AppAdBanner";
import {AppMainSearch} from "@/components/AppMainSearch";
import {BlogsBlock} from "@/components/AppBlogPage/components/BlogsBlock";
import {useBlog} from "@/hooks/useBlog";
import {BlogPost} from "@/types/BlogType";

export default function Home() {
  const {getPosts} = useBlog();

  const [flats, setFlats] = useState<FlatType[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);

  const fetchFlats = async () => {
    try {
      const response = await getAllFlats();
      setFlats(response.data || response);
    } catch (err) {
      console.error('Error fetching flats:', err);
    }
  };

  useEffect(() => {
    fetchFlats();
    getPosts().then(response => setPosts(response));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={styles.page}>
      <AppMainSearch/>
      <div>
        <AppBlockTitle title='Последние объявления'/>
        <div className={styles.flatCards}>
          {flats.slice(0, 4).map((flat) => (
            <AppSmallFlatCard key={flat.id} slug={flat.slug} image={flat.images[0].url}
                              price={flat.price} parameters={flat.parameters}
                              location={flat.location} flatId={flat.id}
                              flatUserId={flat.userId}
            />
          ))}
        </div>
      </div>
      <AppAdBanner/>
      <div>
        <AppBlockTitle title='Могут подойти'/>
        <div className={styles.flatCards}>
          {flats.sort(() => Math.random() - 0.5).slice(0, 4).map((flat) => (
            <AppSmallFlatCard key={flat.id} slug={flat.slug} image={flat.images[0].url}
                              price={flat.price} parameters={flat.parameters}
                              location={flat.location} flatId={flat.id}
                              flatUserId={flat.userId}
            />
          ))}
        </div>
      </div>
      <BlogsBlock blockTitle='Журнал' seeAllUrl='/blog' posts={posts}/>
    </div>
  );
};
