import { useEffect } from "react";
import Heading from "../Heading/Heading";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Customer1 from "../../assets/Customer1.jpg";
import Customer2 from "../../assets/Customer2.jpg";
import Customer3 from "../../assets/Customer3.jpg";
import Customer4 from "../../assets/Customer4.jpg";
import Customer5 from "../../assets/Customer5.jpg";
import { FaStar } from "react-icons/fa";

const Testimonial = () => {
  return (
    <section>
    <div className="max-w-350 px-10 mx-auto py-20">
      <Heading highlight="Customer" heading="Saying" />

      <div className="flex justify-end mt-5 py-6 gap-x-3">
        <button className="custom-prev text-2xl text-zinc-800 justify-center rounded-lg w-11 h-11 bg-zinc-100 hover:bg-linear-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer">
          <IoIosArrowBack />
        </button>
        <button className="custom-next text-2xl text-zinc-800 justify-center rounded-lg w-11 h-11 bg-zinc-100 hover:bg-linear-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer">
          <IoIosArrowForward />
        </button>
      </div>

      <Swiper
       navigation={{
          nextEl:".custom-next",
          prevEl:".custom-prev"
      }} 
      loop={true}
      breakpoints={{
        640:{slidesPerView:1, spaceBetween:20},
        768:{slidesPerView:2,spaceBetween:20},
        1024:{slidesPerView:3,spaceBetween:20}
      }
      }
      modules={[Navigation]} className="mySwiper">
        {
          review.map(item=>{
            return (
              <SwiperSlide className="bg-zinc-100  rounded-xl p-8">
                <div className="flex gap-5 items-center">
                  <div className="w-16 h-16 rounded-full bg-red-500 outline-2 outline-orange-500 outline-offset-4 overflow-hidden ">
                    <img src={item.image} className="w-full h-full " />
                  </div>
                  <div>
                    <h5 className="text-xl font-bold">{item.name}</h5>
                    <p className="text-zinc-600">{item.profession}</p>
                    <span className="flex text-yellow-400 mt-3 text-xl gap-1">
                      {Array.from({ length: item.rating }, (_, index) => (
                        <FaStar />
                      ))}
                    </span>
                  </div>
                </div>

                <div className="mt-10 min-h-[15vh]">
                  <p>{item.para}</p>
                </div>
              </SwiperSlide>
            );
          })
        }
      </Swiper>

      
    </div>
    </section>
  );
};

export default Testimonial;

const review = [
  {
    id: 1,
    name: "Emily Johson",
    profession: "brand Manager",
    rating: 3,
    para: "Great service and quality products!",
    image: Customer1,
  },
  {
    id: 2,
    name: " Michael Smith",
    profession: "Marketing Manager",
    rating: 3,
    para: "Excellent quality and fast delivery!",
    image: Customer2,
  },
  {
    id: 3,
    name: "Sarah Williams",
    profession: "Product Designer",
    rating: 5,
    para: "The best grocery experience I have ever had!",
    image: Customer3,
  },
  {
    id: 4,
    name: "David Brown",
    profession: "Software Engineer",
    rating: 4,
    para: "Amazing selection of fresh produce!",
    image: Customer4,
  },
  {
    id: 5,
    name: "Olivia Davis",
    profession: "Content Writer",
    rating: 3,
    para: "Wide variety of products at great prices!",
    image: Customer5,
  },
];
