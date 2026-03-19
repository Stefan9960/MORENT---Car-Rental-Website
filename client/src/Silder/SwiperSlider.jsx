import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import { useState, useEffect } from "react"
import axios from "axios";
import { useParams, useLocation } from "react-router";


export default function SwiperSlider()
{
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const { id, collection } = useParams(); 
    const { state } = useLocation();
    const { car: initialCar, collection: initialCollection } = state || {};
    const [car, setCar] = useState(initialCar || null);

        useEffect(() => {
            if (!car) {
                const fetchCollection = collection || initialCollection;
            axios
                .get(`http://localhost:1337/api/${fetchCollection}/${id}?populate=images`)
                .then(res => setCar(res.data.data))
                .catch(err => console.error(err));
                    }
                    }, [id, collection, car, initialCollection]);
        return(
        <div className="flex flex-col-reverse gap-28 mt-14 h-120 mb-42">
            <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={10}
                slidesPerView={3}
                freeMode={true}
                watchSlidesProgress={true}
                modules={[FreeMode, Navigation, Thumbs]}
                className="w-80 h-15 cursor-pointer rounded-lg"
            >
            {car.images?.map(img => (
                <SwiperSlide className="w-80 h-15" key={img.id}>
                    <img
                        src={`http://localhost:1337${img.url}`}
                        alt={car.name}
                        className="w-full h-full object-cover"
                    />
                </SwiperSlide>
            ))}
            </Swiper>
            <Swiper
                style={{
                "--swiper-navigation-color": "#fff",
                "--swiper-pagination-color": "#fff",
                        }}
                spaceBetween={10}
                thumbs={{ swiper: thumbsSwiper }}
                modules={[FreeMode, Navigation, Thumbs]}
                className="w-80 h-90 object-cover"
            >
            {car.images?.map(img => (
                <SwiperSlide key={img.id}>
                    <img
                    src={`http://localhost:1337${img.url}`}
                    alt={car.name}
                    className="Image w-80 h-90 object-contain rounded-lg"
                />
                </SwiperSlide>
            ))}
            </Swiper>
        </div>
    )
}