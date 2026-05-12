import React from 'react';
import styles from '../../styles.module.css';
import {AboutSection} from "@/components/AppBlogPage/components/AboutSection";
import {estateDescription} from "@/data/blogData";
import {MailingBlog} from "@/components/AppBlogPage/components/MailingBlog";
import {BlogPost} from "@/types/BlogType";
import {SinglePostCard} from "@/components/AppBlogPage/components/SinglePostCard";

type EstateTabPropsType = {
  posts: BlogPost[];
};

export const EstateTab = ({posts}: EstateTabPropsType) => {
  const EstatePosts = posts.filter(post => post.section === 'Недвижимость');

  return (
    <div className={styles.tabWrapper}>
      <div className={styles.postsWrapper}>
        {EstatePosts.map(post => <SinglePostCard key={post.id} post={post}/>)}
      </div>
      <MailingBlog/>
      <AboutSection description={estateDescription}/>
    </div>
  )
};
