import React from 'react';
import styles from '../../styles.module.css';
import {AppResult} from "@/components/Common/AppResult";
import {SinglePostCard} from "@/components/AppBlogPage/components/SinglePostCard";
import {BlogPost} from "@/types/BlogType";

type SavedTabPropsType = {
  favoritePosts: BlogPost[] | undefined;
};

export const SavedTab = ({favoritePosts}: SavedTabPropsType) => {

  return favoritePosts?.length
    ? <div className={styles.postsWrapper}>
      {favoritePosts?.map((post) => <SinglePostCard key={post.id} post={post}/>)}
    </div>
    : <AppResult status='404' href='/blog'
                 title='Здесь будут ваши сохранённые статьи'
                 subTitle='Добавить понравившуюся статью можно, нажав на иконку в нижнем
                           правом углу на карточке статьи, а также внутри статьи'
                 buttonText='Выбрать статьи'
    />
};
