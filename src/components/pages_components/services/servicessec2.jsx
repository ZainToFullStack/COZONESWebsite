import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../../style/pages/services/cozoneservicessec2.css";

import services from "../../../components/data/cozoneservicesdataarray.js";
import amenities from "../../../components/data/amenitiesdataarray.js";

const CozoneServicesSec2 = () => {
    return (
        <>
            {/* ---------- SERVICES SECTION ---------- */}
            <section className="cozoneservicessec2_section">
                <p className="cozoneservicessec2_subheading">
                    <span>↪</span> OUR SERVICES <span>↩</span>
                </p>

                <h2 className="cozoneservicessec2_heading">
                    Discover Our Exceptional COZONES Services
                </h2>

                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={3}
                    loop={true}
                    autoplay={{
                        delay: 2000,
                        disableOnInteraction: false,
                    }}
                    speed={800}
                    pagination={{
                        clickable: true,
                        dynamicBullets: true,
                    }}
                    navigation={true}
                    breakpoints={{
                        0: { slidesPerView: 1 },
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 4 },
                    }}
                    className="cozoneservicessec2_swiper"
                >
                    {services.map((service) => (
                        <SwiperSlide key={service.id}>
                            <article className="cozoneservicessec2_card">
                                <div className="cozoneservicessec2_image_outer">
                                    <img
                                        src={service.img}
                                        alt={service.title}
                                        className="cozoneservicessec2_image"
                                    />
                                </div>
                                <div className="cozoneservicessec2_card_content">
                                    <h3 className="cozoneservicessec2_card_title">
                                        {service.title}
                                    </h3>
                                    <p className="cozoneservicessec2_card_text">
                                        {service.text}
                                    </p>
                                </div>
                            </article>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>

            {/* ---------- AMENITIES SECTION ---------- */}
            <section className="cozoneservicessec2_amenities_section">
                <p className="cozoneservicessec2_subheading">
                    <span>↪</span> OUR AMENITIES <span>↩</span>
                </p>

                <h2 className="cozoneservicessec2_heading">
                    Everything You Need to Work Comfortably
                </h2>

                <Swiper
                    modules={[Pagination, Autoplay]}
                    spaceBetween={20}
                    slidesPerView={4}
                    loop={true}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    speed={800}
                    pagination={{
                        clickable: true,
                        dynamicBullets: true,
                    }}
                    breakpoints={{
                        0: { slidesPerView: 2 },
                        640: { slidesPerView: 3 },
                        1024: { slidesPerView: 5 },
                    }}
                    className="cozoneservicessec2_amenities_swiper"
                >
                    {amenities.map((item) => {
                        const Icon = item.icon;
                        return (
                            <SwiperSlide key={item.id}>
                                <div className="cozoneservicessec2_amenity_card">
                                    <Icon
                                        className="cozoneservicessec2_amenity_icon"
                                        color="royalblue"
                                        size={35}
                                    />
                                    <p className="cozoneservicessec2_amenity_name">
                                        {item.name}
                                    </p>
                                </div>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            </section>
        </>
    );
};

export default CozoneServicesSec2;
