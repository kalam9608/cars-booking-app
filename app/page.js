"use client";

import Image from "next/image";
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ciaz from "../public/ciaz-BUpFYUd5.webp";
import baleno from "../public/ciaz-BUpFYUd5.webp";
import grandVitara from "../public/ciaz-BUpFYUd5.webp";

import home from "../public/baleno-DxHeoprX.webp";
import jimny from "../public/jimny-Bu7_zXj9.webp";
import Ignis from "../public/ignis-zq2-1Dyf.webp";
import fronx from "../public/FRONX-DMAm6dS8.webp";
import Search from "../public/search.svg";
import Maruti from "../public/MARUTISUZUKI17.webp";
import HYUNDAInew from "../public/HYUNDAInew.webp";
import mahindranew from "../public/mahindranew.webp";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Link } from "lucide-react";

export default function Home() {
  const images = [
    {
      imageUrl: ciaz,
    },
    {
      imageUrl: home,
    },
    {
      imageUrl: jimny,
    },
    {
      imageUrl: fronx,
    },
    {
      imageUrl: Ignis,
    },
  ];

  const cars = [
    {
      name: "Ignis",
      price: "₹5.35 - ₹7.72 Lakh",
      mileage: "20.89 kmpl",
      features: ["Petrol", "Manual", "1197cc", "5 Seater"],
      offers: ["5% cashback on booking", "2 years free service"],
      image: Ignis,
    },
    {
      name: "Baleno",
      price: "₹6.35 - ₹9.49 Lakh",
      mileage: "21.01 kmpl",
      features: ["Petrol", "Manual/Automatic", "1197cc", "5 Seater"],
      offers: ["Free insurance for 1 year", "5% cashback on booking"],
      image: baleno,
    },
    {
      name: "Fronx",
      price: "₹7.35 - ₹11.49 Lakh",
      mileage: "18.55 kmpl",
      features: ["Petrol", "Manual/Automatic", "1498cc", "5 Seater"],
      offers: ["Free insurance for 2 years", "10% cashback on booking"],
      image: fronx,
    },
    {
      name: "Grand Vitara",
      price: "₹9.99 - ₹19.49 Lakh",
      mileage: "21.80 kmpl",
      features: ["Petrol", "Manual/Automatic", "1462cc", "5 Seater"],
      offers: ["Free insurance for 1 year", "5% cashback on booking"],
      image: grandVitara,
    },
    {
      name: "Jimny",
      price: "₹12.50 - ₹15.00 Lakh",
      mileage: "16.00 kmpl",
      features: ["Petrol", "Manual", "1462cc", "4 Seater"],
      offers: ["5% cashback on booking", "3 years free service"],
      image: jimny,
    },
    {
      name: "Ciaz",
      price: "₹8.72 - ₹11.85 Lakh",
      mileage: "20.65 kmpl",
      features: ["Petrol/Diesel", "Manual/Automatic", "1373cc", "5 Seater"],
      offers: ["Free insurance for 1 year", "10% cashback on booking"],
      image: ciaz,
    },
    {
      name: "Invicto",
      price: "₹16.00 - ₹25.00 Lakh",
      mileage: "18.55 kmpl",
      features: ["Petrol", "Automatic", "1998cc", "7 Seater"],
      offers: ["5% cashback on booking", "2 years free service"],
      image: ciaz,
    },
  ];
  return (
    <div>
      <main className="relative flex flex-col gap-[0px] row-start-2 items-center sm:items-start">
        <Swiper
          slidesPerView={1}
          centeredSlides={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          modules={[Autoplay, Pagination, Navigation, A11y]}
          className="w-full h-full"
        >
          <div className="absolute inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>

          {images?.map((item, index) => (
            <SwiperSlide
              key={index}
              className="relative flex justify-center items-center bg-black/[0.6] h-[12rem] sm:h-[35rem]"
            >
              <button
                className="m-1"
                // onClick={() => {
                //   setImageModal(true);
                //   setOpenImage(item.image);
                //   setActiveImageIndex(index);
                // }}
              >
                <div className=" w-full h-50 sm:h-60 md:h-60 lg:h-70 xl:h-90">
                  <Image
                    src={item.imageUrl}
                    alt="no image"
                    fill
                    className=" object-contain h-[50%] w-[100%] sm:h-[60%] md:h-[60%] lg:h-[70%] xl:h-[90%]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 75vw,50vw"
                  />
                </div>
              </button>
            </SwiperSlide>
          ))}
        </Swiper>{" "}
        <section className="lg:w-4xl w-xl m-auto bg-white  z-20 shadow-lg rounded-2xl -mt-12 p-6 mb-5">
          <h3 className="text-xl font-semibold mb-4 dark:text-gray-900">
            Find Your Dream Car
          </h3>
          <div className="relative flex gap-4 items-center w-full max-w-md">
            <Image
              src={Search}
              alt="Search"
              width={24} // control actual size
              height={24}
              className="absolute left-3"
            />
            <input
              type="text"
              placeholder="Search for you dream cars"
              className="flex-1 border rounded-[4px] min-w-xl pl-10 py-2 focus:outline-none placeholder:text-gray-500 dark:border-gray-300"
              autoFocus={true}
            />

            <Image
              src={Maruti}
              alt="Search"
              width={74}
              height={74}
              className=""
            />
            <Image
              src={HYUNDAInew}
              alt="Search"
              width={74}
              height={74}
              className=""
            />
            <Image
              src={mahindranew}
              alt="Search"
              width={74}
              height={74}
              className=""
            />
          </div>
        </section>
        <section className="m-auto">
          <Carousel
            opts={{
              align: "start",
            }}
            className="w-full max-w-3xl md:max-w-xm"
          >
            <CarouselContent>
              {cars?.map((value, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
                  <div className="p-2">
                    <Card className="w-full max-w-sm overflow-hidden rounded-lg shadow-md hover:shadow-lg">
                      <CardContent className="p-0">
                        <div className="   ">
                          {" "}
                          <Image
                            src={value?.image}
                            alt="GRAND VITARA"
                            className="object-cover w-full"
                          />
                        </div>
                        <div className="p-3">
                          <h2 className="text-sm font-semibold">
                            {value?.name}
                          </h2>
                          <p className="text-gray-700 text-sm mt-2">
                            {value?.price}
                          </p>
                          <p className="text-gray-800 text-sm mt-2 font-medium">
                            View full price
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </section>
        {/* <section className="max-w-7xL m-auto border-2">
          <h2>Our Service</h2>
        </section> */}
      </main>
    </div>
  );
}
