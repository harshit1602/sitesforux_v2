"use client";

import React from "react";
import Image from "next/image";
import { HandPalmIcon, XIcon } from "@phosphor-icons/react";
import NewsletterForm from "./newsletter-form";

const NEWSLETTER_IMAGES = [
  "https://res.cloudinary.com/dp3ie9obh/image/upload/v1734978700/grainient_xpz5jv.png",
  "https://res.cloudinary.com/dp3ie9obh/image/upload/v1734978702/Screenshot_2024-12-01_185944_ipnmxs.png",
  "https://res.cloudinary.com/dp3ie9obh/image/upload/v1734978703/Screenshot_2024-12-01_191812_cetmqk.png",
  "https://res.cloudinary.com/dp3ie9obh/image/upload/v1734978706/Screenshot_2024-12-03_203421_tf72bg.png",
];

interface NewsletterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const NewsletterModal: React.FC<NewsletterModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50">
      <div className="flex flex-col gap-6 items-center justify-center bg-white rounded-2xl py-5 w-fit h-auto overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center w-full px-4">
          <p className="font-geist italic text-base font-medium leading-tight cursor-default text-textprimary">SitesforUX</p>
          <button
            type="button"
            onClick={onClose}
            className="p-1 bg-[#707070]/10 rounded-s hover:bg-[#707070]/20 transition-colors cursor-pointer"
            aria-label="Close newsletter"
          >
            <XIcon size={16} color="#707070" />
          </button>
        </div>

        {/* Tagline */}
        <div className="flex flex-col gap-3 px-4 items-center justify-center">
          <div className="flex gap-2 items-center justify-center py-2 px-4 bg-[#4A90A4]/20 rounded-full text-nowrap">
            <HandPalmIcon size={16} color="#2a9d8f" weight="fill" />
            <p className="font-geist text-sm md:text-base font-medium text-textprimary">Don&apos;t miss design world&apos;s best-kept secrets</p>
          </div>
          <p className="font-geist text-sm italic font-regular text-graytext leading-tight text-center">
            What you&apos;ve seen is only a glimpse— there&apos;s so much <br /> more curated behind.
          </p>
        </div>

        {/* Animated Images — the set is tripled so the shared marqueeLeft
            keyframes (which shift by one third) loop seamlessly */}
        <div className="w-full md:w-[406px] overflow-hidden">
          <div
            className="flex gap-4"
            style={{ width: "max-content", animation: "marqueeLeft 20s linear infinite" }}
          >
            {[...NEWSLETTER_IMAGES, ...NEWSLETTER_IMAGES, ...NEWSLETTER_IMAGES].map((src, i) => (
              <Image
                key={i}
                src={src}
                alt={i < NEWSLETTER_IMAGES.length ? "Curated design resource preview" : ""}
                width={235}
                height={120}
                loading="lazy"
              />
            ))}
          </div>
        </div>

        {/* Subscription Text */}
        <div className="flex flex-col gap-4 pt-1 px-4 items-center justify-center w-full">
          <p className="font-geist text-graytext text-sm font-regular leading-tight text-center">
            Subscribe now to unlock weekly updates on the latest <br /> design gems and exclusive resources
          </p>

          {/* Form */}
          <div className="flex flex-col gap-2 items-center justify-center w-full">
            <NewsletterForm variant="light" location="newsletter_modal" />
            <p className="font-geist text-xs text-graytext">No spam, just pure design gold 🤌</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsletterModal;