import React from 'react';
import styles from '../styles.module.css';
import {RightOutlined} from "@ant-design/icons";
import Link from "next/link";
import {SinglePostCard} from "@/components/AppBlogPage/components/SinglePostCard";
import {BlogPost} from "@/types/BlogType";

type AppBlogsBlock = {
  blockTitle: string;
  seeAllUrl?: string;
  posts: BlogPost[];
};

export const BlogsBlock = ({blockTitle, seeAllUrl, posts}: AppBlogsBlock) => {
  return (
    <div className={styles.blogsBlockContainer}>
      <div className={styles.blogsBlockHeader}>
        <div className={styles.blockTitle}>{blockTitle}</div>
        {seeAllUrl && <Link href={seeAllUrl}>
          <div className={styles.seeAll}>
            <div>Смотреть все</div>
            <RightOutlined/>
          </div>
        </Link>}
      </div>
      <div className={styles.blogsBlockPosts}>
        {posts.slice(0, 4).map((post: BlogPost) => (
          <SinglePostCard key={post.id} post={post}/>
        ))}
      </div>
    </div>
  )
};
