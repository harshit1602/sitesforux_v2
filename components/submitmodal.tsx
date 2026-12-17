"use client";

import React, { useState } from "react";
import { XIcon } from "@phosphor-icons/react/dist/ssr";
import { trackEvent } from "@/lib/analytics";

interface SubmitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SubmitModal: React.FC<SubmitModalProps> = ({ isOpen, onClose }) => {
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [userName, setUserName] = useState('');
  const [userSocial, setUserSocial] = useState('');

  // Valid once all fields are filled (derived — no extra state needed)
  const isValid = Boolean(websiteUrl.trim() && userName.trim() && userSocial.trim());

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm">
      <div className="flex flex-col gap-5 items-center justify-center bg-white rounded-2xl py-6 px-4 w-full max-w-[360px] h-auto overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-center w-full cursor-pointer">
          <p className="font-geist italic text-base font-semibold text-black">SitesforUX</p>
          <button
            onClick={onClose}
            className="p-1.5 bg-[#707070]/10 rounded hover:bg-[#707070]/20 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <XIcon size={16} color="#707070" />
          </button>
        </div>

        {/* Tagline */}
        <div className="flex flex-col gap-2 items-center justify-center text-center">
          <div className="flex gap-2 items-center justify-center py-1.5 px-3 bg-[#2a9d8f]/10 rounded-full">
            <p>🌟</p>
            <p className="font-geist text-xs sm:text-sm italic font-medium text-[#2a9d8f]">Share Your Favorite Resources</p>
          </div>
          <p className="font-geist text-xs sm:text-sm italic font-regular text-[#707070] leading-snug">
            Drop a link, add your socials, <br className="hidden sm:inline" /> and be part of something bigger.
          </p>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-2 items-center justify-center w-full">
          <form
            action="https://formbold.com/s/oaKDP"
            method="POST"
            onSubmit={() => trackEvent("submit_form_submit", { website_url: websiteUrl })}
            className="flex flex-col gap-2 items-center justify-center w-full"
          >
            <input
              className="font-geist text-sm p-2 rounded-md border border-[#707070]/35 text-black placeholder:text-[#707070]/60 w-full focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]"
              type="url"
              placeholder="Website URL"
              name="website link"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              required
            />
            <input
              className="font-geist text-sm p-2 rounded-md border border-[#707070]/35 text-black placeholder:text-[#707070]/60 w-full focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]"
              type="text"
              placeholder="Your Name"
              name="user name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
            />
            <input
              className="font-geist text-sm p-2 rounded-md border border-[#707070]/35 text-black placeholder:text-[#707070]/60 w-full focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]"
              type="url"
              placeholder="Twitter/LinkedIn URL"
              name="user social"
              value={userSocial}
              onChange={(e) => setUserSocial(e.target.value)}
              required
            />
            <button
              className={`rounded-md font-geist text-sm px-4 py-2 w-full transition-all mt-2 ${
                isValid
                  ? 'bg-[#2a9d8f] text-white hover:bg-[#20786e] cursor-pointer'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              type="submit"
              disabled={!isValid}
            >
              Submit
            </button>
          </form>
          <p className="font-geist text-xs text-[#707070]/80 mt-1">Your contribution is highly appreciated</p>
        </div>
      </div>
    </div>
  );
};

export default SubmitModal;