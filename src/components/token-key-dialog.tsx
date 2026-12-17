"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

interface TokenKeyDialogProps {
  isOpen: boolean;
  title?: string;
  apiKey: string | null;
  message?: string;
  onClose: () => void;
}

/**
 * 新密钥展示弹窗：完整显示密钥（可选中）、一键复制，明确告知旧密钥已失效。
 */
export function TokenKeyDialog({
  isOpen,
  title = "新密钥已生成",
  apiKey,
  message = "旧密钥已立即失效，请使用新密钥更新客户端配置。",
  onClose,
}: TokenKeyDialogProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setCopied(false);
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen, apiKey]);

  if (!isMounted || !isOpen) return null;

  const handleCopy = async () => {
    if (!apiKey) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(apiKey);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // ignore
      }
    }
  };

  const dialog = (
    <div className="fixed inset-0 z-[100] flex items-center justify-center animate-fadeIn">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative max-w-md w-full mx-4 rounded-lg shadow-lg border border-primary/20 dark:border-primary/15 bg-light-card dark:bg-dark-card overflow-hidden animate-slideIn">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-light-text-primary dark:text-dark-text-primary mb-2">{title}</h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">{message}</p>

          <div className="rounded-md border border-primary/20 dark:border-primary/30 bg-primary/5 p-3">
            <code className="block text-xs break-all select-all text-light-text-primary dark:text-dark-text-primary font-mono">
              {apiKey ?? "-"}
            </code>
          </div>

          <div className="mt-6 flex justify-end space-x-3">
            <button
              className="px-4 py-2 rounded-md text-sm font-medium border border-primary/20 dark:border-primary/30 text-light-text-primary dark:text-dark-text-primary hover:bg-primary/5 transition-all duration-200"
              onClick={handleCopy}
            >
              {copied ? "已复制" : "复制密钥"}
            </button>
            <button
              className="px-4 py-2 rounded-md text-sm font-medium bg-primary text-white hover:bg-primary/90 transition-all duration-200"
              onClick={onClose}
            >
              我已保存
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(dialog, document.body);
}
