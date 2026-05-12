import React, {useRef, useState} from 'react';
import styles from '../styles.module.css';
import {Swiper, SwiperSlide} from 'swiper/react';
import {FreeMode, Navigation, Thumbs} from 'swiper/modules';
import type {Swiper as SwiperType} from 'swiper';
import {ImagesType} from "@/types/FlatType";
import Image from "next/image";

import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

interface ImageSliderProps {
  images: ImagesType[];
}

export const MediaBlock = ({images}: ImageSliderProps) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const mainSwiperRef = useRef<SwiperType | null>(null);

  return (
    <div className={styles.mediaWrapper}>
      <Swiper
        spaceBetween={10}
        navigation={true}
        thumbs={{swiper: thumbsSwiper}}
        modules={[FreeMode, Navigation, Thumbs]}
        onSwiper={(swiper) => (mainSwiperRef.current = swiper)}
        className="mb-4 rounded-lg shadow-lg"
      >
        {images.map((img, index) => (
          <SwiperSlide key={`main-${index}`}>
            <div className="aspect-video bg-gray-200 flex items-center justify-center">
              <Image
                src={img.url}
                width={808}
                height={400}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-contain max-h-[500px]"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <Swiper
        onSwiper={setThumbsSwiper}
        spaceBetween={8}
        slidesPerView={5}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Thumbs]}
        className="thumbs-slider"
        breakpoints={{
          320: {slidesPerView: 3},
          640: {slidesPerView: 4},
          1024: {slidesPerView: 5},
        }}
      >
        {images.map((img, index) => (
          <SwiperSlide key={`thumb-${index}`}>
            <button
              onClick={() => mainSwiperRef.current?.slideTo(index)}
              className="block w-full h-full relative pt-[100%] overflow-hidden rounded-md"
            >
              <Image
                width={140}
                height={60}
                src={img.url}
                alt={`Thumbnail ${index + 1}`}
                className="absolute inset-0 w-full h-full object-cover hover:opacity-90 transition-opacity"
              />
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
