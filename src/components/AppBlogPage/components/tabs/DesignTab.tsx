import React from 'react';
import styles from '../../styles.module.css';
import {MailingBlog} from "@/components/AppBlogPage/components/MailingBlog";
import {AboutSection} from "@/components/AppBlogPage/components/AboutSection";
import {BlogPost} from "@/types/BlogType";
import {SinglePostCard} from "@/components/AppBlogPage/components/SinglePostCard";

type DesignTabPropsType = {
  posts: BlogPost[];
};

export const DesignTab = ({posts}: DesignTabPropsType) => {
  const DesignPosts = posts.filter(post => post.section === 'Дизайн и ремонт');

  return (
    <div className={styles.tabWrapper}>
      <div className={styles.postsWrapper}>
        {DesignPosts.map(post => <SinglePostCard key={post.id} post={post}/>)}
      </div>
      <MailingBlog/>
      <AboutSection description={'Что-то да будет'}/>
    </div>
  )
};
