"use client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  IoIosArrowDropleftCircle,
  IoIosArrowDroprightCircle,
} from "react-icons/io";
import Link from "next/link";
import Image from "next/image";

function ImageSlider({ banners = [] }) {
  if (!Array.isArray(banners) || banners.length === 0) {
    return (
      <div className="text-center text-gray-500">No banners available</div>
    );
  }

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  const fallbackImage = "/contact2.webp"; // Ensure this image exists in the public folder

  return (
    <div className="w-full h-[80dvh] relative mx-auto rounded-sm max-md:rounded-none overflow-hidden shadow-sm shadow-black mb-[5%]">
      <Slider draggable fade {...settings}>
        {banners.map((banner) => {
          const imageUrl = banner?.banner?.path
            ? `${process.env.NEXT_PUBLIC_BACKEND_URL}${banner.banner.path}`
            : fallbackImage;

          return (
            <div key={banner.id} className="relative">
              <div className="w-full h-[80dvh] max-md:h-[50dvh]">
                <Link href={`/resources/${banner.id}-${banner.slug}`}>
                  <Image
                    src={imageUrl}
                    alt={banner.title || "Banner Image"}
                    layout="fill"
                    className="rounded-sm max-md:rounded-none"
                    objectFit="cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 p-4 text-white">
                    <h2 className="text-xl max-md:text-sm font-bold">
                      {banner.title}
                    </h2>
                  </div>
                </Link>
              </div>
            </div>
          );
        })}
      </Slider>
    </div>
  );
}

export default ImageSlider;
