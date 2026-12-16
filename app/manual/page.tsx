import type { ReactNode } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { ArrowUpRight } from "../components/ArrowUpRight";

/**
 * 웹사이트 관리자(Sanity Studio) 매뉴얼.
 * 메뉴에는 노출하지 않고 /manual 주소로만 접근합니다.
 * 캡처 이미지는 public/manual/ 에 있습니다.
 */

const TITLE = "IBD Lab 웹사이트 관리자 매뉴얼";
const DESCRIPTION = "🚨🚨웹사이트 관리자 필독!🚨🚨";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: { index: false, follow: false },
};

const STUDIO_URL = "https://ibd-lab-2027.vercel.app/studio";

/* ───────── 작은 구성 요소 ───────── */

type Mark = { l: number; t: number; w: number; h: number; n?: number };

/** 캡처 이미지 + 빨간 강조 박스(위치는 이미지 대비 %) */
function Shot({ src, marks = [], caption }: { src: string; marks?: Mark[]; caption?: ReactNode }) {
  return (
    <figure className="my-6">
      <div className="relative overflow-hidden rounded-md border border-[var(--border)] bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/manual/${src}`} alt="" className="block w-full" loading="lazy" />
        {marks.map((m, i) => (
          <div key={i}>
            <div
              className="absolute rounded border-2 border-[#e5484d]"
              style={{ left: `${m.l}%`, top: `${m.t}%`, width: `${m.w}%`, height: `${m.h}%` }}
            />
            {m.n && (
              <span
                className="absolute flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#e5484d] text-[11px] font-semibold text-white"
                style={{ left: `${m.l}%`, top: `${m.t}%` }}
              >
                {m.n}
              </span>
            )}
          </div>
        ))}
      </div>
      {caption && <figcaption className="mt-2 text-sm text-[var(--muted)]">{caption}</figcaption>}
    </figure>
  );
}

/** Studio 화면의 버튼 이름 (검은 배경에 반전 글자) */
function Btn({ children }: { children: ReactNode }) {
  return (
    <span className="mx-0.5 inline-block rounded bg-[var(--foreground)] px-1.5 text-[0.85em] font-medium leading-snug whitespace-nowrap text-[var(--background)]">
      {children}
    </span>
  );
}

function Pair({ children }: { children: ReactNode }) {
  return <div className="grid gap-x-6 sm:grid-cols-2 [&_figure]:my-3">{children}</div>;
}

function FieldTable({ rows, head = ["항목", "설명"] }: { rows: [ReactNode, ReactNode, boolean?][]; head?: [string, string] }) {
  // 항목 이름에 * 표시(JSX)가 있으면 표 아래에 범례를 붙여요
  const hasRequired = rows.some(([k]) => typeof k !== "string");
  return (
    <div className="my-6">
      <table className="w-full border-collapse text-sm">
      <thead>
        <tr className="border-b border-[var(--foreground)]/30 text-left">
          <th className="w-[38%] py-2 pr-4 font-semibold">{head[0]}</th>
          <th className="py-2 font-semibold">{head[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([k, v, unused], i) => (
          <tr key={i} className="border-b border-[var(--border)] align-top">
            <td className="py-2 pr-4 font-medium">{k}</td>
            <td className={`py-2 leading-relaxed ${unused ? "text-[var(--muted)]" : ""}`}>{v}</td>
          </tr>
        ))}
      </tbody>
      </table>
      {hasRequired && (
        <p className="mt-2 text-xs text-[var(--muted)]">
          <span className="text-[#e5484d]">*</span> 필수 입력
        </p>
      )}
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <div className="my-6 border border-[var(--foreground)]/20 px-4 py-3 text-sm leading-relaxed">{children}</div>;
}

function H3({ children }: { children: ReactNode }) {
  return <h3 className="mt-10 mb-3 text-lg font-medium first:mt-0">{children}</h3>;
}

function P({ children }: { children: ReactNode }) {
  return <p className="mb-3 text-base leading-relaxed">{children}</p>;
}

function List({ children }: { children: ReactNode }) {
  return <ul className="mb-4 list-disc space-y-1.5 pl-5 text-base leading-relaxed">{children}</ul>;
}

/** 섹션: 왼쪽 번호·제목, 오른쪽 내용 (다른 페이지와 같은 12칸 그리드) */
function Section({ id, no, title, children }: { id: string; no: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid gap-8 border-t border-[var(--foreground)] pt-12 pb-24 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <h2 className="text-2xl font-medium tracking-tight md:sticky md:top-24 md:text-3xl">
              <span className="mr-3">{no}</span>
              {title}
            </h2>
          </div>
          <div className="md:col-span-8">{children}</div>
        </div>
      </div>
    </section>
  );
}

const TOC = [
  ["start", "시작하기"],
  ["basics", "공통 사용법"],
  ["settings", "Site Settings"],
  ["events", "Latest News"],
  ["project", "Project"],
  ["people", "People"],
  ["publications", "Publications"],
  ["faq", "자주 묻는 질문"],
] as const;

/* ───────── 페이지 ───────── */

export default function ManualPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      <main className="pt-24">
        <section className="mx-auto max-w-6xl px-6 pt-8 pb-8 md:px-8 md:pt-24">
          <p className="mb-4 font-mono text-xs uppercase tracking-wide text-[var(--muted)]">Admin Manual</p>
          <h1 className="max-w-3xl text-2xl font-medium tracking-tight md:text-3xl">
            IBD Lab 웹사이트 관리자 매뉴얼
          </h1>
          <p className="mt-3 text-lg md:text-xl">작성자 장은아</p>
          <a
            href={STUDIO_URL}
            target="_blank"
            rel="noreferrer"
            className="group mt-8 flex max-w-xl items-center justify-between gap-4 bg-[var(--foreground)] px-5 py-4 text-[var(--background)] transition-opacity hover:opacity-80"
          >
            <span>
              <span className="block text-sm font-semibold">관리자 페이지 바로가기</span>
              <span className="mt-1 block text-lg md:text-xl">ibd-lab-2027.vercel.app/studio</span>
            </span>
            <ArrowUpRight className="h-5 w-5 shrink-0" />
          </a>
          <nav className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {TOC.map(([id, label], i) => (
              <a key={id} href={`#${id}`} className="transition-opacity hover:opacity-60">
                <span className="mr-1.5 font-mono text-[var(--muted)]">{String(i + 1).padStart(2, "0")}</span>
                {label}
              </a>
            ))}
          </nav>
          <Note>
            수정 후 오른쪽 아래 <Btn>Publish</Btn>를 누르면 약 1분 뒤 사이트에 반영돼요. Publish를 누르지 않으면 사이트는 바뀌지 않아요.
          </Note>
        </section>

        {/* 01 */}
        <Section id="start" no="01" title="시작하기">
          <H3>접속과 로그인</H3>
          <ol className="mb-4 list-decimal space-y-1.5 pl-5 text-base leading-relaxed">
            <li>
              <a href={STUDIO_URL} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                {STUDIO_URL} <ArrowUpRight className="mr-1" />
              </a>{" "}
              에 접속해요.
            </li>
            <li>로그인 화면에서 <b>IBD Google 계정</b>으로 로그인해요.</li>
          </ol>

          <H3>화면 구성</H3>
          <Shot
            src="01.jpg"
            marks={[{ l: 1.1, t: 14.4, w: 30, h: 31.5 }]}
          />
          <FieldTable
            head={["메뉴", "사이트의 어디에 나오나"]}
            rows={[
              ["Site Settings", "교수님 소개, 연락처, 주소, 연구 분야, 각 페이지 상단 문구"],
              ["Latest News", "메인 Latest News, News 페이지와 팝업"],
              ["Project", "메인 Research Projects, Projects 페이지"],
              ["People", "People 페이지 (그룹별 순서)"],
              ["Publications", "Publications 페이지, 메인 Publications"],
            ]}
          />
        </Section>

        {/* 02 */}
        <Section id="basics" no="02" title="공통 사용법">
          <H3>수정하고 Publish 하기</H3>
          <Shot
            src="02.jpg"
            marks={[
              { l: 39.8, t: 8.6, w: 6.6, h: 4.4, n: 1 },
              { l: 87.2, t: 94, w: 7.9, h: 4.8, n: 2 },
            ]}
            caption={<>① 내용을 고치면 노란 <b>Draft</b> 표시가 생겨요(아직 사이트에 안 보임). ② 오른쪽 아래 <Btn>Publish</Btn>를 눌러야 반영돼요.</>}
          />
          <List>
            <li>입력하는 즉시 자동 저장돼요. 따로 저장 버튼은 없어요.</li>
            <li><b>Published</b>(초록)는 사이트에 나가 있는 내용, <b>Draft</b>(노랑)는 아직 Publish 안 한 수정본이에요.</li>
            <li>Publish 후 사이트 반영까지 <b>최대 1분</b> 정도 걸려요. 1분 뒤 새로고침해 보세요.</li>
          </List>

          <H3>이미지 관련</H3>
          <List>
            <li>이미지 칸에 파일을 끌어다 놓거나 <Btn>Upload</Btn>를 눌러요.</li>
            <li><b>JPG·PNG·WebP, 10MB 이하</b>만 올릴 수 있어요. 넘으면 빨간 경고가 뜨고 Publish가 막혀요.</li>
            <li>사진이 크면 <a href="/compress" className="underline underline-offset-4">이미지 용량 줄이기 <ArrowUpRight className="mr-1" /></a>에서 줄인 이미지를 올려 주세요. 가로 2000px, WebP로 바꿔 주세요.</li>
            <li>
              이미지 오른쪽 위 자르기 아이콘으로 <b>Crop</b>(잘라낼 영역)과 <b>Hotspot</b>(꼭 보여야 할 부분)을 정할 수 있어요. 사이트 썸네일이 정사각형·16:9 등으로 잘릴 때 이 기준을 써요.
            </li>
          </List>

          <H3>새 항목 만들기</H3>
          <P>목록 위쪽의 <Btn>＋</Btn> 버튼을 누르면 빈 편집 화면이 열려요. 내용을 채우고 Publish 하면 돼요.</P>

          <H3>삭제하기</H3>
          <P>
            편집 화면 오른쪽 아래 Publish 옆 <Btn>⋯</Btn> → <Btn>Delete</Btn>. 사이트에서 바로 사라지니 신중하게 눌러 주세요. 잠깐 숨기기만 하려면 <Btn>⋯</Btn> → <Btn>Unpublish</Btn>를 쓰면 돼요.
          </P>

          <H3>실수했을 때 되돌리기</H3>
          <List>
            <li>Publish 전: <Btn>⋯</Btn> → <Btn>Discard changes</Btn>로 수정 전 상태로 돌아가요.</li>
            <li>Publish 후: 편집 화면 오른쪽 위 <Btn>⋯</Btn> → <Btn>Review changes</Btn>(변경 기록)에서 이전 버전을 골라 <Btn>Restore</Btn> 하세요.</li>
          </List>

        </Section>

        {/* 03 */}
        <Section id="settings" no="03" title="Site Settings">
          <P>사이트 전체에 한 번씩 쓰이는 문구를 모아둔 곳이에요.</P>
          <FieldTable
            head={["항목", "사이트에서"]}
            rows={[
              ["Professor bio", "People 페이지 교수님 프로필 옆 소개글"],
              ["Contact email", "Contact 페이지 Inquiries 메일 주소, 푸터 연락처"],
              ["Contact note", "Contact 페이지 메일 주소 아래 안내 문구"],
              ["Address", "Contact 페이지 Location, 푸터 주소"],
              ["Research areas", "메인 두 번째 섹션의 연구 분야 목록. 위아래로 끌어 순서 변경"],
              ["Research 소개글", "메인 Research areas 옆 문단"],
              ["Social links", "푸터 오른쪽 링크 목록. 위아래로 끌어 순서 변경"],
              ["○○ 페이지 상단 문구", "People, Projects, Publications, News, Contact 각 페이지 맨 위 큰 문장"],
            ]}
          />
          <Shot
            src="03.jpg"
            marks={[{ l: 35.6, t: 59.5, w: 56, h: 34 }]}
            caption="페이지 상단 문구는 Site Settings 맨 아래에 있어요. 한 줄로만 입력할 수 있어요."
          />
          <Note>칸을 비워 두면 사이트는 미리 정해둔 기본 문구를 보여줘요. 글자를 지워도 빈칸으로 나오지 않아요.</Note>
        </Section>

        {/* 04 */}
        <Section id="events" no="04" title="Latest News">
          <P>메인 <b>Latest News</b>에 <b>가장 최근 소식 3개</b>가 자동으로 나와요.</P>
          <Pair>
            <Shot src="04.jpg" marks={[{ l: 57.9, t: 8.3, w: 3, h: 4.6 }]} caption="목록은 날짜 최신순. ＋ 버튼으로 새 소식 작성." />
            <Shot src="05.jpg" marks={[{ l: 85.9, t: 65.8, w: 7.8, h: 5.4 }]} caption={<>새 소식은 제목 입력 후 Slug의 <Btn>Generate</Btn>를 꼭 눌러요.</>} />
          </Pair>
          <FieldTable
            rows={[
              [<>Title <span className="text-[#e5484d]">*</span></>, "제목. 메인 썸네일 위에 표시"],
              [<>Slug <span className="text-[#e5484d]">*</span></>, <>팝업 주소용 이름. <Btn>Generate</Btn>로 제목에서 자동 생성. 비어 있으면 팝업이 열리지 않아요</>],
              [<>Date <span className="text-[#e5484d]">*</span></>, "날짜. 새 소식을 만들면 오늘 날짜가 미리 채워져요. 지난 행사면 행사 날짜로 바꿔요. 메인·목록 정렬 기준"],
              [<>Thumbnail <span className="text-[#e5484d]">*</span></>, "썸네일 사진. 메인·News 목록에 표시"],
              [<>Body <span className="text-[#e5484d]">*</span></>, "본문. 팝업에 표시. 글, 굵게, 링크, 이미지 가능"],
            ]}
          />
          <Pair>
            <Shot src="06.jpg" caption="Thumbnail. 오른쪽 위 아이콘으로 자르기·중심 지정." />
            <Shot src="07.jpg" caption="Body. 툴바의 Image로 본문 중간에 사진 추가." />
          </Pair>
        </Section>

        {/* 05 */}
        <Section id="project" no="05" title="Project">
          <P>
            Projects 페이지에는 전체가 <b>시작일 최신순</b>으로, 메인 <b>Research Projects</b>에는 <b>진행 중(Ongoing)</b> 프로젝트와 <b>Featured</b>를 켠 프로젝트가 나와요.
          </P>
          <Pair>
            <Shot src="08.jpg" caption="Title, Status(Ongoing / Finished)" />
            <Shot src="09.jpg" caption="Start, End, Granted by, Keywords" />
          </Pair>
          <Shot
            src="10.jpg"
            marks={[
              { l: 37.9, t: 45.5, w: 56.3, h: 13.6, n: 1 },
              { l: 37.9, t: 65.3, w: 56.3, h: 14.2, n: 2 },
            ]}
            caption="① YouTube 주소를 넣으면 Projects 페이지 썸네일을 눌러 영상으로 이동해요. ② 끝난 프로젝트 중 메인에 보여줄 것만 Featured를 켜요."
          />
          <FieldTable
            rows={[
              [<>Title <span className="text-[#e5484d]">*</span></>, "프로젝트 이름"],
              [<>Status <span className="text-[#e5484d]">*</span></>, "Ongoing은 메인에 항상 표시. 끝나면 Finished로 바꿔요"],
              ["Start / End", "기간. 끝난 프로젝트는 End의 연도가 표시돼요"],
              ["Granted by", "지원 기관"],
              ["Keywords", "키워드. 입력 후 Enter로 하나씩 추가"],
              [<>Thumbnail <span className="text-[#e5484d]">*</span></>, "썸네일. Projects 페이지·메인에 표시"],
              ["Video", "YouTube 주소 (선택)"],
              ["Featured", "Finished 프로젝트를 메인에 보여줄지"],
            ]}
          />
        </Section>

        {/* 06 */}
        <Section id="people" no="06" title="People">
          <P>
            People 메뉴는 사이트의 그룹과 똑같이 나뉘어 있어요. 그룹을 열고 <b>왼쪽 점 6개(⠿)를 잡고 위아래로 끌어 순서 변경</b>해요. 순서는 바로 저장되고 Publish는 필요 없어요.
          </P>
          <Pair>
            <Shot src="11.jpg" caption="Professor · Post-Doc · PhD/MS Students · PhD/MS Alumni. 맨 아래 All people은 전체 보기." />
            <Shot src="12.jpg" marks={[{ l: 65.1, t: 15.8, w: 2.8, h: 36.5 }]} caption="점 6개를 잡고 위아래로 끌어 순서 변경" />
          </Pair>
          <Pair>
            <Shot src="14.jpg" marks={[{ l: 40.6, t: 40.8, w: 24, h: 30.8 }]} caption="Roles는 여러 개 선택 가능. 체크한 그룹마다 사이트에 나와요." />
            <Shot src="15.jpg" caption={<>Website / CV를 넣으면 이름 옆에 <ArrowUpRight className="mr-1" />가 붙고 클릭하면 이동해요.</>} />
          </Pair>
          <FieldTable
            rows={[
              [<>Name (EN) <span className="text-[#e5484d]">*</span> / (KO)</>, "영문 이름, 한글 이름"],
              [<>Photo <span className="text-[#e5484d]">*</span></>, "프로필 사진 (세로 3:4로 잘려요)"],
              [<>Roles <span className="text-[#e5484d]">*</span></>, "소속 그룹. 졸업 후 재입학하면 예: PhD Student + MS Alumni"],
              [<>Background (학위) <span className="text-[#e5484d]">*</span></>, "학위·출신 학교"],
              ["Research interests", "관심 분야 태그. Enter로 추가"],
              ["Current position", "졸업생만. 학위 대신 현재 소속을 보여줘요"],
              ["E-mail", "메일 주소"],
              ["Website / CV", <>개인 웹사이트·CV 주소. 교수님은 “Website <ArrowUpRight className="mr-1" />”로 표시</>],
            ]}
          />
          <Note>
            <b>졸업할 때</b> — Roles에서 Student 체크를 풀고 Alumni를 체크한 뒤, Current position에 현재 소속을 적고 Publish 하세요.
          </Note>
        </Section>

        {/* 07 */}
        <Section id="publications" no="07" title="Publications">
          <P>
            카테고리 4개로 나뉘어 있어요. 기본은 최신순이고, 점 6개를 잡고 위아래로 끌어 순서 변경할 수 있어요.
          </P>
          <Shot
            src="16.jpg"
            marks={[
              { l: 33.1, t: 13.8, w: 30.4, h: 20.8, n: 1 },
              { l: 65.1, t: 16, w: 2.8, h: 82, n: 2 },
            ]}
            caption="① 카테고리를 고르고 ② 점 6개를 잡고 위아래로 끌어 순서 변경. 메인에는 Refereed Journals 맨 위 5편이 나와요."
          />
          <Shot
            src="18.jpg"
            marks={[{ l: 40.6, t: 36.3, w: 55.6, h: 44.6 }]}
            caption={<><b>Citation</b>이 사이트에 그대로 나오는 문장이에요. 학술지명은 Italic(Ctrl/Cmd+I).</>}
          />
          <FieldTable
            rows={[
              [<>Category <span className="text-[#e5484d]">*</span></>, "4개 중 하나. 바꾸면 해당 카테고리 목록으로 옮겨가요"],
              [<>Citation <span className="text-[#e5484d]">*</span></>, <><b>사이트에 표시되는 인용문.</b> 저자, 연도, 제목, 학술지, 권호, 지수까지 한 문장으로</>],
              ["Link / DOI", <>인용문 끝 버튼. doi.org 주소면 “DOI <ArrowUpRight className="mr-1" />”, 아니면 “Link <ArrowUpRight className="mr-1" />”</>],
              [<>Year <span className="text-[#e5484d]">*</span></>, "발행 연도. Studio 목록 표시·정렬용 (사이트에는 안 보여요)"],
            ]}
          />
        </Section>

        {/* 08 */}
        <Section id="faq" no="08" title="자주 묻는 질문">
          <H3>Publish 했는데 사이트가 그대로예요.</H3>
          <P>1분 정도 기다린 뒤 새로고침해 보세요. 그래도 그대로면 편집 화면에 노란 Draft가 남아 있는지 확인하고 다시 Publish 하세요.</P>
          <H3>메인에 소식이 안 나와요.</H3>
          <P>메인에는 날짜가 가장 최근인 소식 3개만 나와요. Publish 했는지, Date가 다른 소식보다 오래되지 않았는지 확인해 보세요.</P>
          <H3>소식을 눌러도 팝업이 안 열려요.</H3>
          <P>Slug가 비어 있어요. Slug 칸의 Generate를 누르고 Publish 하세요.</P>
          <H3>사람이 두 그룹에 나와요.</H3>
          <P>Roles에 두 개가 체크돼 있어서 그래요. 의도한 게 아니면 하나를 풀어 주세요.</P>
          <H3>“Unknown fields” 같은 노란 경고가 보여요.</H3>
          <P>사이트 코드가 바뀌어서 예전 칸이 남아 있다는 뜻이에요. 새로고침해 보고, 그래도 보이면 웹사이트 담당자에게 알려 주세요. 임의로 지우지 마세요.</P>
          <H3>로그인이 안 돼요 / 메뉴가 안 보여요.</H3>
          <P>IBD Google 계정으로 로그인했는지 확인하세요.</P>
        </Section>
      </main>

      <Footer className="mt-0" />
    </div>
  );
}
