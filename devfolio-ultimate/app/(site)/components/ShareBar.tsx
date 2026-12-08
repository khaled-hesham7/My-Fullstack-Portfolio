"use client";

import React from "react";
import { CheckIcon } from "@heroicons/react/24/solid";
import { useCopyToClipboard } from "react-use";
import { FaTwitter, FaFacebook, FaLinkedin, FaLink } from "react-icons/fa";

interface ShareBarProps {
  title: string;
  lang?: string;
  className?: string;
}

export default function ShareBar({
  title,
  lang = "en",
  className = "mt-1",
}: ShareBarProps) {
  const [copiedLink, setCopiedLink] = React.useState(false);
  const [, copyToClipboard] = useCopyToClipboard();
  const isAr = lang === "ar";

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      copyToClipboard(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const shareOnTwitter = () => {
    if (typeof window !== "undefined") {
      const url = encodeURIComponent(window.location.href);
      const text = encodeURIComponent(title);
      window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, "_blank", "noopener,noreferrer");
    }
  };

  const shareOnFacebook = () => {
    if (typeof window !== "undefined") {
      const url = encodeURIComponent(window.location.href);
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank", "noopener,noreferrer");
    }
  };

  const shareOnLinkedIn = () => {
    if (typeof window !== "undefined") {
      const url = encodeURIComponent(window.location.href);
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mr-2 rtl:mr-0 rtl:ml-2">
        {isAr ? "مشاركة:" : "Share:"}
      </span>

      {/* Copy Link */}
      <button
        type="button"
        onClick={handleCopyLink}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900/60 border border-slate-800 hover:border-slate-700 text-gray-300 hover:text-white transition-all cursor-pointer active:scale-95"
      >
        {copiedLink ? (
          <>
            <CheckIcon className="h-3.5 w-3.5 text-green-500" />
            <span className="text-green-500 font-semibold">
              {isAr ? "تم النسخ!" : "Copied!"}
            </span>
          </>
        ) : (
          <>
            <FaLink className="h-3 w-3" />
            <span>{isAr ? "نسخ الرابط" : "Copy Link"}</span>
          </>
        )}
      </button>

      {/* Twitter */}
      <button
        type="button"
        onClick={shareOnTwitter}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900/60 border border-slate-800 hover:border-slate-700 text-gray-300 hover:text-white transition-all cursor-pointer active:scale-95"
      >
        <FaTwitter className="h-3 w-3 text-[#1DA1F2]" />
        <span>Twitter</span>
      </button>

      {/* Facebook */}
      <button
        type="button"
        onClick={shareOnFacebook}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900/60 border border-slate-800 hover:border-slate-700 text-gray-300 hover:text-white transition-all cursor-pointer active:scale-95"
      >
        <FaFacebook className="h-3 w-3 text-[#1877F2]" />
        <span>Facebook</span>
      </button>

      {/* LinkedIn */}
      <button
        type="button"
        onClick={shareOnLinkedIn}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900/60 border border-slate-800 hover:border-slate-700 text-gray-300 hover:text-white transition-all cursor-pointer active:scale-95"
      >
        <FaLinkedin className="h-3 w-3 text-[#0A66C2]" />
        <span>LinkedIn</span>
      </button>
    </div>
  );
}
