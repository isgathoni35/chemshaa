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
      className="absolute inset-0 w-full h-full bg-[#fce116] z-30 flex flex-col justify-between px-6 py-6 md:py-8 select-none overflow-y-auto"
      aria-label="More Settings Menu"
      role="dialog"
      aria-modal="true"
    >
      {/* Upper Section: Back button, Title & List Items */}
      <div className="flex flex-col">
        {/* Back Button */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 -ml-2 flex items-center justify-center text-[#111111] hover:bg-black/10 active:bg-black/20 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black/40"
            aria-label="Back to waiting lobby"
            title="Back"
          >
            <ArrowLeft className="w-6 h-6 stroke-[2.5]" />
          </button>
        </div>

        {/* Header Title: "More" */}
        <div className="mt-5 mb-8">
          <h2 className="font-sans font-normal text-4xl sm:text-[40px] text-[#111111] tracking-tight">
            More
          </h2>
        </div>

        {/* Menu Items List */}
        <div className="flex flex-col space-y-6">
          {/* Phone Number */}
          <div className="flex items-center space-x-4 cursor-default">
            <div className="w-6 flex items-center justify-center text-[#111111]">
              <Smartphone className="w-6 h-6 stroke-[2]" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-sans font-medium text-[16px] text-[#111111] leading-tight">
                Phone Number
              </span>
              <span className="font-sans text-[13px] text-zinc-700/85 mt-0.5">
                +254759663737
              </span>
            </div>
          </div>

          {/* Joined On */}
          <div className="flex items-center space-x-4 cursor-default">
            <div className="w-6 flex items-center justify-center text-[#111111]">
              <Calendar className="w-6 h-6 stroke-[2]" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-sans font-medium text-[16px] text-[#111111] leading-tight">
                Joined On
              </span>
              <span className="font-sans text-[13px] text-zinc-700/85 mt-0.5">
                8/18/2026 8:09 PM
              </span>
            </div>
          </div>

          {/* Contact Us */}
          <button
            type="button"
            className="flex items-center space-x-4 text-left w-full hover:opacity-80 active:opacity-60 transition-opacity focus:outline-none"
          >
            <div className="w-6 flex items-center justify-center text-[#111111]">
              <Mail className="w-6 h-6 stroke-[2]" />
            </div>
            <span className="font-sans font-medium text-[16px] text-[#111111]">
              Contact Us
            </span>
          </button>

          {/* Follow Our Updates On 𝕏 */}
          <button
            type="button"
            className="flex items-center space-x-4 text-left w-full hover:opacity-80 active:opacity-60 transition-opacity focus:outline-none"
          >
            <div className="w-6 flex items-center justify-center text-[#111111]">
              <Sparkles className="w-6 h-6 stroke-[2]" />
            </div>
            <span className="font-sans font-medium text-[16px] text-[#111111]">
              Follow Our Updates On 𝕏
            </span>
          </button>
        </div>
      </div>

      {/* Destructive Actions (Delete Account & Log Out) */}
      <div className="flex flex-col space-y-6 pt-10 pb-2">
        {/* Delete Account */}
        <button
          type="button"
          className="flex items-center space-x-4 text-left w-full text-red-600 hover:text-red-700 active:opacity-60 transition-colors focus:outline-none"
        >
          <div className="w-6 flex items-center justify-center text-red-600">
            <Trash2 className="w-6 h-6 stroke-[2]" />
          </div>
          <span className="font-sans font-semibold text-[16px] text-red-600">
            Delete Account
          </span>
        </button>

        {/* Log Out */}
        <button
          type="button"
          className="flex items-center space-x-4 text-left w-full text-red-600 hover:text-red-700 active:opacity-60 transition-colors focus:outline-none"
        >
          <div className="w-6 flex items-center justify-center text-red-600">
            <LogOut className="w-6 h-6 stroke-[2]" />
          </div>
          <span className="font-sans font-semibold text-[16px] text-red-600">
            Log Out
          </span>
        </button>
      </div>
    </motion.div>
  );
};
