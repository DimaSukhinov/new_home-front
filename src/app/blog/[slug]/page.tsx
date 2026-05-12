'use client'

import React, {useEffect, useState, use} from "react";
import {BlogPost} from "@/types/BlogType";
import {useBlog} from "@/hooks/useBlog";
import {AppSinglePostPage} from "@/components/AppSinglePostPage";

export default function PostPage({params}: { params: Promise<{ slug: string }> }) {
  const {getPost} = useBlog();
  const [post, setPost] = useState<BlogPost>();
  const resolvedParams = use(params);

  useEffect(() => {
    getPost(resolvedParams.slug).then(setPost);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolvedParams.slug]);

  return post && <AppSinglePostPage post={post}/>
};
