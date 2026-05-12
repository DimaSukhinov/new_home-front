import React, {useEffect, useState} from 'react';
import styles from '../styles.module.css';
import Image from "next/image";
import {BookOutlined} from "@ant-design/icons";
import {formatDate} from "@/utils/formatDate";
import {useBlog} from "@/hooks/useBlog";
import {BlogPost} from "@/types/BlogType";
import Link from 'next/link';

import PostImg from '../../../../public/19581.webp';

type PostCardPropsType = {
  post: BlogPost;
};

export const SinglePostCard = ({post}: PostCardPropsType) => {
  const {isPostInFavourite, toggleFavourite} = useBlog();
  const [isFavourite, setIsFavourite] = useState<boolean>(false);

  useEffect(() => {
    if (post.id) {
      isPostInFavourite(post.id).then(response => setIsFavourite(response as boolean));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toFavourite = (postId: number, e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavourite(postId, isFavourite);
    setIsFavourite(!isFavourite);
  };

  return (
    <Link href={`/blog/${post.slug}`}>
      <div className={styles.singlePostWrapper}>
        <Image src={PostImg} width={276} alt='postImage'/>
        <div className={styles.singlePostData}>
          <div className={styles.singlePostTheme}>{post.section}</div>
          <div className={styles.singlePostTitle}>
            {post.title}
          </div>
          <div className={styles.singlePostFooter}>
            <div className={styles.singlePostDate}>{formatDate(post.createdAt)}</div>
            <div className={styles.singlePostSave}
                 style={{backgroundColor: isFavourite ? '#a9d8f6' : ''}}
                 onClick={(e) => toFavourite(post.id, e)}>
              <BookOutlined style={{color: isFavourite ? '#0084fb' : ''}}/>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
};
