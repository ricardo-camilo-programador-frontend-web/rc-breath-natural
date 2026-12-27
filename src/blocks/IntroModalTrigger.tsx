"use client";

import { useIntroModalStore } from "@/store/introModalStore";

export function IntroModalTrigger() {
  const openModal = useIntroModalStore((state) => state.openModal);

  return (
    <button
      type="button"
      onClick={openModal}
      className="text-gray-300 hover:text-white transition-colors text-left"
    >
      About this project
    </button>
  );
}
