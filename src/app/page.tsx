"use client";

import { Button } from "@/components/ui/button";
import { MoveRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  if (isMobile) {
    return (
      <div className="flex flex-col  bg-gradient-to-b from-[#FFF5FB] to-[#ECD8FF] gap-10 py-5 px-5 items-center justify-center">
        <div className="px-22 py-15 flex flex-col gap-6 items-center justify-center text-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <div className="flex flex-row gap-1">
              <div className="w-5 h-5 relative">
                <Image
                  src="/ai-magic.png"
                  alt="ai-magic"
                  fill
                  className="object-cover"
                />
              </div>
              <p>AI excellence</p>
            </div>
            <div className="h-10 w-59 relative">
              <Image
                src="/download.png"
                alt="download"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <h1 className="text-black text-3xl  leading-[3.5rem]">
            Make Every Stay <br /> A Smart Move
          </h1>
          <div className="relative">
            <Image
              src="/heroImg1.png"
              alt="Demo Image"
              width={270}
              height={180}
              // fill
              className=" border-black border-15 rounded-sm"
              
            />
            <Image
              src="/hero-top.png"
              alt="Demo Image"
              sizes="30"
              width={30}
              height={30}
              className="absolute -top-2 right-1/2 transform translate-x-1/2"
            />
           
            <Image
              src="/hero-left.png"
              alt="Demo Image"
              sizes="30"
              width={30}
              height={30}
              className="absolute -left-2 top-1/2 transform -translate-y-1/2"
            />
            <Image
              src="/hero-right.png"
              alt="Demo Image"
              sizes="30"
              width={30}
              height={30}
              className="absolute -right-2 top-1/2 transform -translate-y-1/2"
            />
            <Image
              src="/hero-bottom.png"
              alt="Demo Image"
              sizes="30"
              width={30}
              height={30}
              className="absolute -bottom-2 right-1/2 transform translate-x-1/2"
            />
          </div>

          <div className=" text-[#6C7989] ">
            One app. Smart check-ins, fast service, and chill vibes from booking
            to checkout. It’s hotel ops - but way smarter.
          </div>
          <div className="flex flex-row gap-4">
            <Button className="group flex items-center gap-0">
              Get Started
              <MoveRight className="opacity-0 size-0 translate-x-0 transition-all duration-300 group-hover:size-4 group-hover:opacity-100 group-hover:translate-x-2" />
            </Button>
            <Button variant="outline" className="group flex items-center gap-0">
              Book a Demo
              <MoveRight className="opacity-0 size-0 translate-x-0 transition-all duration-300 group-hover:size-4 group-hover:opacity-100 group-hover:translate-x-2" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 justify-between items-center  bg-gradient-to-b from-[#FFF5FB] to-[#ECD8FF] gap-10">
      <div className="px-22 py-15 flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-row gap-1">
            <div className="w-5 h-5 relative">
              <Image
                src="/ai-magic.png"
                alt="ai-magic"
                fill
                className="object-cover"
              />
            </div>
            <p>AI excellence</p>
          </div>
          <div className="h-10 w-59 relative">
            <Image
              src="/download.png"
              alt="download"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <h1 className="text-black text-6xl  leading-[3.5rem]">
          Make Every Stay <br /> A Smart Move
        </h1>
        <div className=" text-[#6C7989] ">
          One app. Smart check-ins, fast service, and chill vibes from booking
          to checkout. It’s hotel ops - but way smarter.
        </div>
        <div className="flex flex-row gap-4">
          <Button className="group flex items-center gap-0">
            Get Started
            <MoveRight className="opacity-0 size-0 translate-x-0 transition-all duration-300 group-hover:size-4 group-hover:opacity-100 group-hover:translate-x-2" />
          </Button>
          <Button variant="outline" className="group flex items-center gap-0">
            Book a Demo
            <MoveRight className="opacity-0 size-0 translate-x-0 transition-all duration-300 group-hover:size-4 group-hover:opacity-100 group-hover:translate-x-2" />
          </Button>
        </div>
      </div>
      <div className="relative h-full ">
        <Image
          src="/heroImg1.png"
          alt="Demo Image"
          fill
          className="object-contain"
        />
      </div>
    </div>
  );
}
