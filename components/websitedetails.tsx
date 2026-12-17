"use client";

import React from "react";
import Image from "next/image";
import { ArrowRightIcon, XIcon } from "@phosphor-icons/react";

export interface WebsiteTag {
  label: string;
  bgColor: string;
  textColor: string;
}

export interface WebsiteDetailsProps {
  imageSrc: string;
  category: string;
  title: string;
  description: string;
  tags: WebsiteTag[];
  pricing: string;
  submitterName: string;
  submitterAvatar: string;
  websiteInfo: string;
  isEditorsChoice?: boolean;
  buttonText?: string;
  onVisit?: () => void;
  /** Shows a close (×) button over the image — needed on phones, where little backdrop is left to tap. */
  onClose?: () => void;
}

export default function WebsiteDetails({
  imageSrc,
  category,
  title,
  description,
  tags,
  pricing,
  submitterName,
  submitterAvatar,
  websiteInfo,
  isEditorsChoice = false,
  buttonText,
  onVisit,
  onClose,
}: WebsiteDetailsProps) {
  return (
    <div className="w-full max-w-[630px] h-auto p-2 sm:p-3 flex flex-col gap-4 sm:gap-6 rounded-xl bg-[#FAFAFA] font-geist z-1 my-auto">
      {/* Top Image */}
      <div className="relative w-full aspect-[5/2] overflow-hidden rounded-sm bg-black/5">
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes="(max-width: 660px) 100vw, 630px"
          className="object-cover"
        />
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="absolute top-2 right-2 flex items-center justify-center size-8 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-main"
          >
            <XIcon size={16} weight="bold" />
          </button>
        )}
      </div>

      {/* Header Section */}
      <div className="w-full px-1 sm:px-2 flex flex-col sm:flex-row justify-between gap-2 sm:items-center">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs sm:text-sm text-textprimary">{category}</span>
          <span className="text-xs text-graytext">/</span>
          <span className="font-semibold text-lg sm:text-xl text-textprimary">{title}</span>
        </div>

        {isEditorsChoice && (
          <div>
            <p className="font-medium text-xs sm:text-sm text-textprimary">Editors Choice</p>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="flex flex-col md:flex-row gap-5 md:gap-4 flex-1 px-1 sm:px-2">
        {/* Left Column */}
        <div className="flex flex-col gap-5 justify-between flex-1">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-normal text-graytext">Description</span>
            <p className="text-sm font-medium text-textprimary leading-snug">
              {description}
            </p>
          </div>
          
          <div className="flex flex-col gap-1">
            <span className="text-xs font-normal text-graytext">Tags</span>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="text-xs sm:text-sm font-medium px-2 py-0.5 sm:py-1 rounded-sm capitalize"
                  style={{
                    backgroundColor: tag.bgColor,
                    color: tag.textColor,
                  }}
                >
                  {tag.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-5 flex-1">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-normal text-graytext">Pricing</span>
            <span className="text-sm font-medium text-textprimary capitalize">{pricing}</span>
          </div>
          
          <div className="flex flex-col gap-1">
            <span className="text-xs font-normal text-graytext">Submitted By</span>
            <div className="flex flex-row items-center gap-1.5">
              <Image
                src={submitterAvatar}
                alt={submitterName}
                width={16}
                height={16}
                className="w-4 h-4 rounded-full object-cover"
              />
              <span className="text-sm font-medium text-textprimary capitalize">{submitterName}</span>
            </div>
          </div>
          
          <div className="flex flex-col gap-1">
            <span className="text-xs font-normal text-graytext">Go To Website for</span>
            <p className="text-sm font-medium text-[#252525] leading-snug">
              {websiteInfo}
            </p>
          </div>
        </div>
      </div>

      {/* Button */}
      <button
        onClick={onVisit}
        className="w-full bg-[#2CB8A0] py-2.5 rounded-sm flex flex-row items-center justify-center gap-2 hover:bg-[#25A08B] transition-colors hover:cursor-pointer mt-2"
      >
        <span className="text-base font-semibold text-[#000000]">
          {buttonText ?? `Visit ${title}`}
        </span>
        <ArrowRightIcon size={16} color="#000000" weight="bold" />
      </button>
    </div>
  );
}