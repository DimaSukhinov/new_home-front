import React, {useEffect, useState} from "react";
import styles from "../styles.module.css";
import {BookOutlined, ShareAltOutlined} from "@ant-design/icons";
import {usePathname, useSearchParams} from "next/navigation";
import {useMessage} from "@/hooks/useMessage";
import {useBlog} from "@/hooks/useBlog";

type PostOptionsPropsType = {
  postId: number;
};

export const PostOptions = ({postId}: PostOptionsPropsType) => {
  const pathname = usePathname();
  const {contextHolder, success} = useMessage();
  const searchParams = useSearchParams();
  const {isPostInFavourite, toggleFavourite} = useBlog();

  const [isFavourite, setIsFavourite] = useState<boolean>(false);

  useEffect(() => {
    isPostInFavourite(postId).then(response => setIsFavourite(response as boolean));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toFavourite = () => {
    toggleFavourite(postId, isFavourite);
    setIsFavourite(!isFavourite);
  };

  const shareUrl = () => {
    const fullUrl = `${window.location.origin}${pathname}${
      searchParams.toString() ? `?${searchParams.toString()}` : ''
    }`;
    navigator.clipboard.writeText(fullUrl);
    success('Ссылка на пост скопирована!');
  };

  return <>
    {contextHolder}
    <div className={styles.headerBlock}>
      <div className={styles.headerOption} onClick={toFavourite}>
        <BookOutlined style={{color: isFavourite ? '#0084fb' : ''}}/>
        {isFavourite ? ' Сохранён' : ' Сохранить'}
      </div>
      <div className={styles.headerOption} onClick={shareUrl}>
        <ShareAltOutlined/> Поделиться
      </div>
    </div>
  </>
};
