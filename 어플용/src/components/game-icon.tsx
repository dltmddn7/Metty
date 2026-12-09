"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string | null;
  alt: string;
  /** 크기·테두리 등은 className으로 정한다 (예: "size-9 rounded-[4px]") */
  className?: string;
};

/**
 * 게임 아이콘. 이미지를 못 불러오면 이름 글자로 대신 보여준다.
 * Community Dragon 이미지는 크기가 제각각이라 next/image 대신 일반 img를 쓴다.
 */
export function GameIcon({ src, alt, className = "" }: Props) {
  const [failed, setFailed] = useState(!src);
  const ref = useRef<HTMLImageElement>(null);

  // 화면이 준비되기 전에 이미 실패한 이미지도 잡아낸다
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <span
        title={alt}
        className={`inline-flex items-center justify-center overflow-hidden bg-elevated px-0.5 text-center text-[9px] leading-tight text-fg-2 ${className}`}
      >
        {alt}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src ?? undefined}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
