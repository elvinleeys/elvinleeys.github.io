import Link from "next/link";
import { Icon } from "@/shared/ui/Icon";
import { PageHeader } from "@/widgets/page-header";
import { SiteFooter } from "@/widgets/site-footer";
import { Amoeba } from "./Amoeba";
import { BackLink } from "./BackLink";

const DIGIT =
  "text-[168px] leading-[.74] font-extrabold tracking-[-0.04em] text-accent tabular-nums max-md:text-[112px]";
const BUTTON =
  "group/btn inline-flex min-h-[48px] items-center justify-center gap-[8px] rounded-[8px] border px-[24px] text-[16px] font-semibold transition-colors duration-200 max-md:w-full";

export function NotFoundPage() {
  return (
    <>
      <PageHeader />
      <main className="relative flex min-h-[calc(100vh-155px)] items-center justify-center overflow-hidden px-[24px] pt-[96px] pb-[112px] max-md:min-h-[calc(100vh-204px)] max-md:px-[20px] max-md:pt-[64px] max-md:pb-[80px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[42%] left-1/2 size-[880px] -translate-1/2 animate-aura-breath rounded-full bg-[radial-gradient(closest-side,var(--aura),var(--aura-weak)_55%,transparent_72%)] max-md:size-[520px]"
        />
        <div className="relative flex w-full max-w-[720px] flex-col items-center gap-[20px] text-center">
          <div
            role="img"
            aria-label="404"
            className="relative mb-[8px] flex items-center justify-center gap-[4px] select-none"
          >
            <span className={DIGIT}>4</span>
            <Amoeba className="mx-[2px] size-[150px] shrink-0 overflow-visible max-md:size-[100px]" />
            <span className={DIGIT}>4</span>
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="absolute -top-[22px] -right-[30px] size-[26px] animate-spark text-accent max-md:-top-[16px] max-md:-right-[18px] max-md:size-[18px]"
            >
              <path
                d="M12 1C12.8 7.4 16.6 11.2 23 12C16.6 12.8 12.8 16.6 12 23C11.2 16.6 7.4 12.8 1 12C7.4 11.2 11.2 7.4 12 1Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <span className="text-[13px] font-medium tracking-[0.24em] text-accent uppercase">Error 404</span>
          <h1 className="text-[40px] leading-[1.25] font-bold tracking-[-0.02em] max-md:text-[28px]">
            이 경로는 아직 관찰되지 않았어요
          </h1>
          <p className="text-[18px] leading-[1.75] text-muted max-md:text-[16px]">
            주소가 바뀌었거나, 아직 준비되지 않은 페이지예요. <br className="max-md:hidden" />
            이전 페이지로 돌아가거나 메인에서 다시 둘러보세요.
          </p>
          <div className="mt-[12px] flex gap-[12px] max-md:w-full max-md:flex-col">
            <BackLink className={`${BUTTON} border-ink bg-ink text-bg`}>
              <Icon
                name="left"
                size={18}
                strokeWidth={3}
                className="transition-transform duration-200 group-hover/btn:-translate-x-[3px]"
              />
              이전 페이지로
            </BackLink>
            <Link href="/" className={`${BUTTON} border-border bg-chip hover:border-accent`}>
              <Icon name="home" size={18} strokeWidth={1.8} />
              메인으로
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
