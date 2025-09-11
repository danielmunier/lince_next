'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';

const SwiperLogos = () => {
  // Array com os números dos clientes disponíveis
  const clientNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];

  return (
    <div className="my-8 c-swiper">
      <Swiper
        spaceBetween={20}
        slidesPerView={6}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 10,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 15,
          },
          1024: {
            slidesPerView: 6,
            spaceBetween: 20,
          },
        }}
        pagination={{ clickable: true }}
        navigation
        onSlideChange={() => console.log('slide change')}
        onSwiper={(swiper) => console.log(swiper)}
      >
        {clientNumbers.map((clientNumber, index) => (
          <SwiperSlide key={index}>
            <div className='h-24 flex items-center justify-center'>
              <Image 
                width={90} 
                height={90} 
                src={`/assets/clients/client-${clientNumber}.png`} 
                alt={`client ${clientNumber}`}
                className="object-contain"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}


export default SwiperLogos

