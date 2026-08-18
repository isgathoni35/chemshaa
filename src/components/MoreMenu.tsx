"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Smartphone,
  Calendar,
  Mail,
  Sparkles,
  Trash2,
  LogOut,
} from "lucide-react";

interface MoreMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MoreMenu: React.FC<MoreMenuProps> = ({ isOpen, onClose }) => {
  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", damping: 30, stiffness: 300 }}
      className="absolute inset-0 w-full h-full bg-body-yellow z-30 flex flex-col select-none overflow-y-auto pt-6 pb-8"
      aria-label="More Settings Menu"
      role="dialog"
      aria-modal="true"
    >
      {/* Top Header Section */}
      <div className="px-6">
        {/* Back Arrow Button */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 -ml-2 flex items-center justify-center text-[#111111] hover:bg-black/10 active:bg-black/20 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black/40 cursor-pointer"
            aria-label="Back to waiting lobby"
            title="Back"
          >
            <ArrowLeft size={24} className="stroke-[2.5]" />
          </button>
        </div>

        {/* Large "More" Title */}
        <div className="mt-4">
          <h2 className="font-sans font-normal text-4xl sm:text-[42px] text-[#111111] tracking-tight">
            More
          </h2>
        </div>
      </div>

      {/* Unified Menu Items Container */}
      <div className="flex flex-col gap-6 mt-8 px-6">
        {/* Phone Number */}
        <div className="flex items-start space-x-4 cursor-default">
          <div className="flex-shrink-0 pt-0.5 text-[#111111]">
            <Smartphone size={24} className="stroke-[2]" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-sans font-medium text-lg text-[#111111] leading-snug">
              Phone Number
            </span>
            <span className="font-sans text-sm text-gray-700 leading-tight">
              +254759663737
            </span>
          </div>
        </div>

        {/* Joined On */}
        <div className="flex items-start space-x-4 cursor-default">
          <div className="flex-shrink-0 pt-0.5 text-[#111111]">
            <Calendar size={24} className="stroke-[2]" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-sans font-medium text-lg text-[#111111] leading-snug">
              Joined On
            </span>
            <span className="font-sans text-sm text-gray-700 leading-tight">
              8/18/2026 8:09 PM
            </span>
          </div>
        </div>

        {/* Contact Us */}
        <button
          type="button"
          className="flex items-center space-x-4 text-left w-full hover:opacity-80 active:opacity-60 transition-opacity focus:outline-none cursor-pointer"
        >
          <div className="flex-shrink-0 text-[#111111]">
            <Mail size={24} className="stroke-[2]" />
          </div>
          <span className="font-sans font-medium text-lg text-[#111111]">
            Contact Us
          </span>
        </button>

        {/* Follow Our Updates On 𝕏 */}
        <button
          type="button"
          className="flex items-center space-x-4 text-left w-full hover:opacity-80 active:opacity-60 transition-opacity focus:outline-none cursor-pointer"
        >
          <div className="flex-shrink-0 text-[#111111]">
            <Sparkles size={24} className="stroke-[2]" />
          </div>
          <span className="font-sans font-medium text-lg text-[#111111]">
            Follow Our Updates On 𝕏
          </span>
        </button>

        {/* Delete Account */}
        <button
          type="button"
          className="flex items-center space-x-4 text-left w-full text-red-600 hover:text-red-700 active:opacity-60 transition-colors focus:outline-none cursor-pointer"
        >
          <div className="flex-shrink-0 text-red-600">
            <Trash2 size={24} className="stroke-[2]" />
          </div>
          <span className="font-sans font-semibold text-lg text-red-600">
            Delete Account
          </span>
        </button>

        {/* Log Out */}
        <button
          type="button"
          className="flex items-center space-x-4 text-left w-full text-red-600 hover:text-red-700 active:opacity-60 transition-colors focus:outline-none cursor-pointer"
        >
          <div className="flex-shrink-0 text-red-600">
            <LogOut size={24} className="stroke-[2]" />
          </div>
          <span className="font-sans font-semibold text-lg text-red-600">
            Log Out
          </span>
        </button>
      </div>
    </motion.div>
  );
};
