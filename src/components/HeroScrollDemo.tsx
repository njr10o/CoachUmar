"use client";
import React from "react";
import { ContainerScroll } from "./ui/container-scroll-animation";

export function HeroScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden pb-[100px] pt-[100px] bg-[#fdfbf7]">
      <ContainerScroll
        titleComponent={
          <>
            <h2 className="text-3xl md:text-5xl font-semibold text-black dark:text-white uppercase">
              Discover our <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none text-[#B08D57]">
                Private Gym
              </span>
            </h2>
          </>
        }
      >
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop"
          alt="Our Private Gym"
          className="mx-auto rounded-2xl object-cover h-full w-full object-center"
          draggable={false}
          loading="lazy"
          decoding="async"
        />
      </ContainerScroll>
    </div>
  );
}
