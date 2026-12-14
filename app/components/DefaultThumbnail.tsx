import { Logo } from "./Logo";

/** 썸네일이 없을 때 쓰는 기본 이미지: 검정 배경 + 흰색 ibd 로고 */
export function DefaultThumbnail({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center bg-[#3a3a3a] text-white ${className}`}>
      <Logo className="w-1/3 max-w-40 h-auto" />
    </div>
  );
}
