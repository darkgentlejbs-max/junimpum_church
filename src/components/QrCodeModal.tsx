"use client";

import { useState } from "react";
import { QrCode, X, Download, Copy, Check } from "lucide-react";

const SITE_URL = "https://junimpum-church.vercel.app/";

export function QrCodeModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<"card" | "basic">("card");
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const imgSrc =
    tab === "card"
      ? "/images/junimpum-qr-card.png"
      : "/images/junimpum-qr-basic.png";
  const downloadName =
    tab === "card"
      ? "주님품교회_홈페이지_QR홍보카드.png"
      : "주님품교회_홈페이지_QR코드.png";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100 bg-[#FAF9F6]">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-[#F1731C] text-white flex items-center justify-center">
              <QrCode size={16} />
            </span>
            <div>
              <h3 className="text-sm font-bold text-stone-900">
                홈페이지 QR코드
              </h3>
              <p className="text-[11px] text-stone-500">
                스캔하거나 이미지를 저장해 홍보에 활용해 보세요
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 transition-colors cursor-pointer"
            aria-label="닫기"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="px-5 pt-4">
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-stone-100 rounded-xl">
            <button
              type="button"
              onClick={() => setTab("card")}
              className={`py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                tab === "card"
                  ? "bg-white text-[#F1731C] shadow-xs"
                  : "text-stone-500 hover:text-stone-800"
              }`}
            >
              홍보 카드형 (로고 포함)
            </button>
            <button
              type="button"
              onClick={() => setTab("basic")}
              className={`py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                tab === "basic"
                  ? "bg-white text-[#F1731C] shadow-xs"
                  : "text-stone-500 hover:text-stone-800"
              }`}
            >
              기본 QR형 (인쇄·삽입용)
            </button>
          </div>
        </div>

        {/* QR Preview */}
        <div className="px-5 py-4 flex flex-col items-center">
          <div className="w-full max-w-[260px] rounded-2xl overflow-hidden border border-stone-200/80 bg-white shadow-xs flex items-center justify-center p-2">
            <img
              src={imgSrc}
              alt="주님품교회 홈페이지 바로가기 QR코드"
              className="w-full h-auto object-contain rounded-xl"
            />
          </div>

          <div className="mt-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-50 border border-stone-200/70 max-w-full">
            <span className="text-[11px] font-mono text-stone-600 truncate">
              {SITE_URL}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-amber-800 hover:text-[#F1731C] shrink-0 cursor-pointer pl-1"
              title="주소 복사"
            >
              {copied ? (
                <>
                  <Check size={12} className="text-emerald-600" />
                  <span className="text-emerald-600">복사됨</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>복사</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="px-5 pb-5 flex items-center gap-2">
          <a
            href={imgSrc}
            download={downloadName}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#F1731C] hover:bg-[#d96212] text-white text-xs font-bold transition-colors shadow-xs"
          >
            <Download size={14} />
            <span>QR 이미지 저장</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="py-2.5 px-4 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition-colors cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}

export default function QrCodeButton({
  variant = "footer",
  onAfterClick,
}: {
  variant?: "footer" | "header" | "mobile";
  onAfterClick?: () => void;
}) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
    if (onAfterClick) onAfterClick();
  };

  return (
    <>
      {variant === "footer" && (
        <button
          type="button"
          onClick={handleOpen}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 text-[11px] font-medium transition-colors cursor-pointer"
        >
          <QrCode size={13} className="text-[#F1731C]" />
          <span>홈페이지 QR코드</span>
        </button>
      )}
      {variant === "header" && (
        <button
          type="button"
          onClick={handleOpen}
          className="inline-flex items-center gap-1 text-[11px] font-medium text-stone-600 hover:text-[#F1731C] transition-colors leading-none cursor-pointer"
          title="홈페이지 바로가기 QR코드 보기"
        >
          <QrCode size={12} className="text-[#F1731C]" />
          <span>QR코드</span>
        </button>
      )}
      {variant === "mobile" && (
        <button
          type="button"
          onClick={handleOpen}
          className="flex items-center gap-2 text-stone-700 hover:text-[#F1731C] font-medium cursor-pointer"
        >
          <span className="w-4 h-4 rounded bg-orange-100 text-[#F1731C] flex items-center justify-center">
            <QrCode size={11} />
          </span>
          <span>홈페이지 QR코드 (공유 · 저장)</span>
        </button>
      )}

      <QrCodeModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
