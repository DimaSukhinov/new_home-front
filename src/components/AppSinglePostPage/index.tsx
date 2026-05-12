import React from "react";
import styles from './styles.module.css';
import {BlogPost} from "@/types/BlogType";
import {Breadcrumb} from "antd";
import Link from "next/link";
import {FieldTimeOutlined} from "@ant-design/icons";
import {formatDate} from "@/utils/formatDate";
import Image from "next/image";

import PostImg from '../../../public/19581.webp';
import {PostOptions} from "@/components/AppSinglePostPage/components/PostOptions";
import {MailingBlog} from "@/components/AppBlogPage/components/MailingBlog";

type PostPagePropsType = {
  post: BlogPost;
};

export const AppSinglePostPage = ({post}: PostPagePropsType) => {

  const getTypeUrl = (type: 'Недвижимость' | 'Дом и уют' | 'Дизайн и ремонт') => {
    if (type === 'Недвижимость') return '/blog?tab=estate';
    if (type === 'Дом и уют') return '/blog?tab=home-and-comfort';
    if (type === 'Дизайн и ремонт') return '/blog?tab=design-and-renovation';
    return '/blog?tab=main';
  };

  const breadcrumbItems = [
    {title: <Link href='/blog'>Блог</Link>},
    {title: <Link href={getTypeUrl(post.section)}>{post.section}</Link>},
    {title: post.title},
  ];

  return (
    <div className={styles.postWrapper}>
      <Breadcrumb items={breadcrumbItems}/>
      <div className={styles.postHeader}>
        <div className={styles.headerBlock}>
          <div>{post.section}</div>
          <div className={styles.headerItem}>
            <FieldTimeOutlined/> {post.timeToRead} мин
          </div>
        </div>
        <PostOptions postId={post.id}/>
      </div>
      <div className={styles.postTitle}>{post.title}</div>
      <div className={styles.postPublishDate}>
        Дата публикации: {formatDate(post.createdAt)}
      </div>
      <Image src={PostImg} width={800} alt='Post main image'/>
      <div className={styles.postContent}>{post.content}</div>
      <div className={styles.postFooter}>
        <PostOptions postId={post.id}/>
      </div>
      <MailingBlog/>
    </div>
  );
};
