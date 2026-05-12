import React from 'react';
import styles from '../../styles.module.css';
import {AboutSection} from "@/components/AppBlogPage/components/AboutSection";
import {homeComfortDescription} from "@/data/blogData";
import {MailingBlog} from "@/components/AppBlogPage/components/MailingBlog";
import {SinglePostCard} from "@/components/AppBlogPage/components/SinglePostCard";
import {BlogPost} from "@/types/BlogType";

type HomeTabPropsType = {
  posts: BlogPost[];
};

export const HomeComfortTab = ({posts}: HomeTabPropsType) => {
  const HomePosts = posts.filter(post => post.section === 'Дом и уют');

  return (
    <div className={styles.tabWrapper}>
      <div className={styles.postsWrapper}>
        {HomePosts.map(post => <SinglePostCard key={post.id} post={post}/>)}
      </div>
      <MailingBlog/>
      <AboutSection description={homeComfortDescription}/>
    </div>
  )
};
