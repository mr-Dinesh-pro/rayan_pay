"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { CheckCircle2, Terminal, X } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/types";

export type ModalType = "getStarted" | "login" | "docs" | null;

interface ModalContextValue {
  activeModal: ModalType;
  openModal: (modal: Exclude<ModalType, null>) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function useModal(): ModalContextValue {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return ctx;
}

export function ModalProvider({
  dict,
  children,
}: {
  dict: Dictionary;
  children: React.ReactNode;
}) {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loginSubmitted, setLoginSubmitted] = useState(false);

  const openModal = useCallback((modal: Exclude<ModalType, null>) => {
    setSubmitted(false);
    setLoginSubmitted(false);
    setActiveModal(modal);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  useEffect(() => {
    if (!activeModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeModal, closeModal]);

  return (
    <ModalContext.Provider value={{ activeModal, openModal, closeModal }}>
      {children}

      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17251f]/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-[480px] rounded-[24px] border border-[#e2e8e3] bg-white p-6 shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.12),0px_8px_10px_-6px_rgba(0,0,0,0.08)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label={dict.modals.getStarted.close}
              className="absolute top-5 end-5 flex size-9 items-center justify-center rounded-[12px] border border-[#e2e8e3] bg-[#f8f9f5] text-[#495750] transition-colors hover:bg-[#f1f4ee] hover:text-[#17251f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087a55]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            {activeModal === "getStarted" && (
              <div>
                <h2
                  id="modal-title"
                  className="pe-10 text-[22px] font-bold leading-[30px] tracking-[-0.3px] text-[#17251f]"
                >
                  {dict.modals.getStarted.title}
                </h2>
                <p className="mt-2 text-[14px] leading-[22px] text-[#495750]">
                  {dict.modals.getStarted.subtitle}
                </p>

                {submitted ? (
                  <div className="mt-6 rounded-[16px] border border-[#e2e8e3] bg-[#e4f5eb] p-5">
                    <div className="flex items-center gap-2 text-[#003825]">
                      <CheckCircle2 className="size-5 shrink-0 text-[#087a55]" />
                      <span className="text-[16px] font-semibold">
                        {dict.modals.getStarted.successTitle}
                      </span>
                    </div>
                    <p className="mt-2 text-[14px] leading-[22px] text-[#003825]">
                      {dict.modals.getStarted.successMessage}
                    </p>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="mt-4 w-full rounded-[12px] bg-[#087a55] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#066345]"
                    >
                      {dict.modals.getStarted.close}
                    </button>
                  </div>
                ) : (
                  <form
                    className="mt-6 flex flex-col gap-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                  >
                    <div>
                      <label className="mb-1.5 block text-[13px] font-medium text-[#17251f]">
                        {dict.modals.getStarted.companyLabel}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={dict.modals.getStarted.companyPlaceholder}
                        className="w-full rounded-[12px] border border-[#cbd5ce] bg-[#f8f9f5] px-4 py-2.5 text-[15px] text-[#17251f] placeholder:text-[#495750]/60 focus:border-[#087a55] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[13px] font-medium text-[#17251f]">
                        {dict.modals.getStarted.emailLabel}
                      </label>
                      <input
                        type="email"
                        required
                        dir="ltr"
                        placeholder={dict.modals.getStarted.emailPlaceholder}
                        className="w-full rounded-[12px] border border-[#cbd5ce] bg-[#f8f9f5] px-4 py-2.5 text-[15px] text-[#17251f] placeholder:text-[#495750]/60 focus:border-[#087a55] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[13px] font-medium text-[#17251f]">
                        {dict.modals.getStarted.crLabel}
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        placeholder={dict.modals.getStarted.crPlaceholder}
                        className="w-full rounded-[12px] border border-[#cbd5ce] bg-[#f8f9f5] px-4 py-2.5 text-[15px] text-[#17251f] placeholder:text-[#495750]/60 focus:border-[#087a55] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="mt-2 w-full rounded-[12px] bg-[#087a55] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#066345] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087a55]"
                    >
                      {dict.modals.getStarted.submit}
                    </button>
                  </form>
                )}
              </div>
            )}

            {activeModal === "login" && (
              <div>
                <h2
                  id="modal-title"
                  className="pe-10 text-[22px] font-bold leading-[30px] tracking-[-0.3px] text-[#17251f]"
                >
                  {dict.modals.login.title}
                </h2>
                <p className="mt-2 text-[14px] leading-[22px] text-[#495750]">
                  {dict.modals.login.subtitle}
                </p>

                {loginSubmitted ? (
                  <div className="mt-6 rounded-[16px] border border-[#e2e8e3] bg-[#e4f5eb] p-5">
                    <div className="flex items-center gap-2 text-[#003825]">
                      <CheckCircle2 className="size-5 shrink-0 text-[#087a55]" />
                      <span className="text-[14px] font-medium leading-[22px]">
                        {dict.modals.login.successMessage}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="mt-4 w-full rounded-[12px] bg-[#087a55] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#066345]"
                    >
                      {dict.modals.login.close}
                    </button>
                  </div>
                ) : (
                  <form
                    className="mt-6 flex flex-col gap-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setLoginSubmitted(true);
                    }}
                  >
                    <div>
                      <label className="mb-1.5 block text-[13px] font-medium text-[#17251f]">
                        {dict.modals.login.emailLabel}
                      </label>
                      <input
                        type="email"
                        required
                        dir="ltr"
                        placeholder={dict.modals.login.emailPlaceholder}
                        className="w-full rounded-[12px] border border-[#cbd5ce] bg-[#f8f9f5] px-4 py-2.5 text-[15px] text-[#17251f] placeholder:text-[#495750]/60 focus:border-[#087a55] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[13px] font-medium text-[#17251f]">
                        {dict.modals.login.passwordLabel}
                      </label>
                      <input
                        type="password"
                        required
                        dir="ltr"
                        placeholder="••••••••"
                        className="w-full rounded-[12px] border border-[#cbd5ce] bg-[#f8f9f5] px-4 py-2.5 text-[15px] text-[#17251f] placeholder:text-[#495750]/60 focus:border-[#087a55] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="mt-2 w-full rounded-[12px] bg-[#087a55] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#066345]"
                    >
                      {dict.modals.login.submit}
                    </button>
                  </form>
                )}
              </div>
            )}

            {activeModal === "docs" && (
              <div>
                <h2
                  id="modal-title"
                  className="pe-10 text-[22px] font-bold leading-[30px] tracking-[-0.3px] text-[#17251f]"
                >
                  {dict.modals.docs.title}
                </h2>
                <p className="mt-2 text-[14px] leading-[22px] text-[#495750]">
                  {dict.modals.docs.subtitle}
                </p>
                <div className="mt-5 rounded-[16px] border border-[#087a55] bg-[#064b39] p-5 text-[#d6e6dd]">
                  <div className="mb-3 flex items-center justify-between border-b border-[#e4f5eb]/20 pb-3">
                    <div className="flex items-center gap-2 text-[13px] font-medium text-[#ffeed8]">
                      <Terminal className="size-4" aria-hidden="true" />
                      <span dir="ltr">POST /v1/payments</span>
                    </div>
                    <span className="rounded-full bg-[#087a55] px-2.5 py-1 text-[11px] font-semibold text-white">
                      201 Created
                    </span>
                  </div>
                  <pre
                    dir="ltr"
                    className="overflow-x-auto text-left font-mono text-[13px] leading-[21px] text-[#d6e6dd]"
                  >{`curl -X POST https://api.rayanpay.sa/v1/payments \\
  -H "Authorization: Bearer sk_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "amount": 145000,
    "currency": "SAR",
    "method": "mada",
    "callback_url": "https://merchant.sa/webhook"
  }'`}</pre>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-5 w-full rounded-[12px] border border-[#cbd5ce] bg-white px-5 py-3 text-[15px] font-semibold text-[#17251f] transition-colors hover:bg-[#f1f4ee]"
                >
                  {dict.modals.docs.close}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </ModalContext.Provider>
  );
}
