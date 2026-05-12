import React from 'react';
import styles from '../../styles.module.css';
import {BlogsBlock} from "@/components/AppBlogPage/components/BlogsBlock";
import {BlogPost} from "@/types/BlogType";
import {MailingBlog} from "@/components/AppBlogPage/components/MailingBlog";

type MainTabPropsType = {
  posts: BlogPost[];
};

export const MainTab = ({posts}: MainTabPropsType) => {
  return (
    <div className={styles.tabWrapper}>
      <BlogsBlock blockTitle='Главное о недвижимости'
                  posts={posts.filter(post => post.section === 'Недвижимость')}/>
      <BlogsBlock blockTitle='Всё о доме и уюте'
                  posts={posts.filter(post => post.section === 'Дом и уют')}/>
      <BlogsBlock blockTitle='Всё о дизайне и ремонте'
                  posts={posts.filter(post => post.section === 'Дизайн и ремонт')}/>
      <MailingBlog/>
    </div>
  )
};
