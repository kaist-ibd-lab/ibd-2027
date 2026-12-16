"use client";

import { useEffect, useRef, useState } from "react";

const QUALITY = 0.8; // 화질 80% 고정 (눈으로는 차이가 거의 없어요)
const WIDTHS = [1200, 2000, 3000, 0] as const; // 0 = 원본 크기 유지
const FORMATS = [
  { value: "image/webp", label: "WebP", ext: "webp" },
  { value: "image/jpeg", label: "JPG", ext: "jpg" },
] as const;

type Format = (typeof FORMATS)[number]["value"];

type Item = {
  id: string;
  file: File;
  status: "working" | "done" | "error";
  blob?: Blob;
  url?: string;
  width?: number;
  height?: number;
  error?: string;
};

function formatBytes(n: number) {
  if (n < 1024 * 1024) return `${Math.max(1, Math.round(n / 1024))}KB`;
  return `${(n / 1024 / 1024).toFixed(1)}MB`;
}

function outName(name: string, ext: string) {
  return `${name.replace(/\.[^.]+$/, "")}.${ext}`;
}

/** 브라우저에서 이미지를 줄여서 새 파일로 만들어요 */
async function compress(file: File, maxWidth: number, type: Format) {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = maxWidth && bitmap.width > maxWidth ? maxWidth / bitmap.width : 1;
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  if (type === "image/jpeg") {
    // JPG는 투명 배경이 없어서 흰색으로 채워요
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
  }
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, type, QUALITY));
  if (!blob) throw new Error("encode");
  return { blob, width, height };
}

export function ImageCompressor() {
  const [items, setItems] = useState<Item[]>([]);
  const [maxWidth, setMaxWidth] = useState<number>(2000);
  const [format, setFormat] = useState<Format>("image/webp");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const urls = useRef<string[]>([]);

  const ext = FORMATS.find((f) => f.value === format)!.ext;

  type Settings = { maxWidth: number; format: Format };
  const settings: Settings = { maxWidth, format };

  const run = async (list: Item[], s: Settings) => {
      for (const item of list) {
        try {
          const { blob, width, height } = await compress(item.file, s.maxWidth, s.format);
          const url = URL.createObjectURL(blob);
          urls.current.push(url);
          setItems((prev) =>
            prev.map((p) => (p.id === item.id ? { ...p, status: "done", blob, url, width, height } : p)),
          );
        } catch {
          setItems((prev) =>
            prev.map((p) =>
              p.id === item.id
                ? { ...p, status: "error", error: "이 파일은 변환할 수 없어요 (HEIC 등은 JPG로 먼저 바꿔 주세요)" }
                : p,
            ),
          );
        }
      }
  };

  const addFiles = (files: FileList | File[]) => {
    const next: Item[] = Array.from(files)
      .filter((f) => f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name))
      .map((file) => ({ id: `${file.name}-${file.size}-${Math.random()}`, file, status: "working" }));
    if (!next.length) return;
    setItems((prev) => [...next, ...prev]);
    run(next, settings);
  };

  /** 설정을 바꾸면 이미 올린 사진도 새 설정으로 다시 변환해요 */
  const changeSettings = (patch: Partial<Settings>) => {
    const s = { ...settings, ...patch };
    setMaxWidth(s.maxWidth);
    setFormat(s.format);
    if (!items.length) return;
    const reset = items.map((p) => ({ ...p, status: "working" as const, blob: undefined, url: undefined }));
    setItems(reset);
    run(reset, s);
  };

  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), []);

  const done = items.filter((i) => i.status === "done" && i.url);
  const before = done.reduce((s, i) => s + i.file.size, 0);
  const after = done.reduce((s, i) => s + (i.blob?.size ?? 0), 0);

  const downloadAll = () => {
    done.forEach((i, n) => {
      setTimeout(() => {
        const a = document.createElement("a");
        a.href = i.url!;
        a.download = outName(i.file.name, ext);
        a.click();
      }, n * 250);
    });
  };

  return (
    <div>
      {/* 설정 */}
      <div className="grid gap-6 border-t border-[var(--foreground)] pt-8 text-sm md:grid-cols-2">
        <fieldset>
          <legend className="mb-2 font-semibold">가로 최대 크기</legend>
          <div className="flex flex-wrap gap-2">
            {WIDTHS.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => changeSettings({ maxWidth: w })}
                className={`border px-3 py-1.5 ${maxWidth === w ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]" : "border-[var(--foreground)]/20 hover:border-[var(--foreground)]"}`}
              >
                {w ? `${w}px` : "원본"}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-[var(--muted)]">사이트에는 2000px면 충분해요.</p>
        </fieldset>

        <fieldset>
          <legend className="mb-2 font-semibold">형식</legend>
          <div className="flex gap-2">
            {FORMATS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => changeSettings({ format: f.value })}
                className={`border px-3 py-1.5 ${format === f.value ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]" : "border-[var(--foreground)]/20 hover:border-[var(--foreground)]"}`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-[var(--muted)]">WebP가 같은 화질에서 더 가벼워요.</p>
        </fieldset>

      </div>

      {/* 올리기 */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFiles(e.dataTransfer.files);
        }}
        className={`mt-8 flex min-h-48 cursor-pointer flex-col items-center justify-center border border-dashed px-6 py-12 text-center transition-colors ${dragging ? "border-[var(--foreground)] bg-[var(--foreground)]/5" : "border-[var(--foreground)]/40 hover:border-[var(--foreground)]"}`}
      >
        <p className="text-lg md:text-xl">사진을 여기로 끌어다 놓거나 눌러서 고르세요</p>
        <p className="mt-2 text-sm text-[var(--muted)]">여러 장을 한 번에 올릴 수 있어요 · JPG, PNG, WebP</p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            if (e.target.files) addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {/* 결과 */}
      {items.length > 0 && (
        <div className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--foreground)] pb-3">
            <p className="text-sm">
              {done.length}/{items.length}장 완료
              {done.length > 0 && (
                <>
                  {" · "}
                  {formatBytes(before)} → <b>{formatBytes(after)}</b>
                  {before > 0 && ` (${Math.round((1 - after / before) * 100)}% 줄었어요)`}
                </>
              )}
            </p>
            <div className="flex gap-2 text-sm">
              <button
                type="button"
                onClick={() => setItems([])}
                className="border border-[var(--foreground)]/20 px-3 py-1.5 hover:border-[var(--foreground)]"
              >
                비우기
              </button>
              <button
                type="button"
                disabled={!done.length}
                onClick={downloadAll}
                className="bg-[var(--foreground)] px-3 py-1.5 text-[var(--background)] transition-opacity hover:opacity-80 disabled:opacity-30"
              >
                모두 내려받기
              </button>
            </div>
          </div>

          <ul>
            {items.map((i) => (
              <li
                key={i.id}
                className="flex items-center gap-4 border-b border-[var(--foreground)]/20 py-3 text-sm"
              >
                <div className="h-14 w-14 shrink-0 overflow-hidden bg-black/5">
                  {i.url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={i.url} alt="" className="h-full w-full object-cover" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate">{i.file.name}</p>
                  <p className="text-xs text-[var(--muted)]">
                    {i.status === "working" && "줄이는 중…"}
                    {i.status === "error" && <span className="text-[#e5484d]">{i.error}</span>}
                    {i.status === "done" && i.blob && (
                      <>
                        {formatBytes(i.file.size)} → <b className="text-[var(--foreground)]">{formatBytes(i.blob.size)}</b>
                        {" · "}
                        {i.width}×{i.height}px
                      </>
                    )}
                  </p>
                </div>
                {i.status === "done" && i.url && (
                  <a
                    href={i.url}
                    download={outName(i.file.name, ext)}
                    className="shrink-0 border border-[var(--foreground)] px-3 py-1.5 hover:bg-[var(--foreground)] hover:text-[var(--background)]"
                  >
                    내려받기
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
