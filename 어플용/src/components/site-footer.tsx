import { getTftData } from "@/lib/get-tft-data";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(iso));
}

export async function SiteFooter() {
  const data = await getTftData();
  return (
    <footer className="mt-12 border-t border-line">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-2 px-4 py-6 text-[12px] text-fg-3">
        <p className="tabular">
          세트 {data.setNumber}
          {data.gameVersion ? ` · 게임 버전 ${data.gameVersion}` : ""} · 데이터 갱신 {formatDate(data.updatedAt)} · 데이터
          출처 Community Dragon
        </p>
        <p>
          이 사이트는 Riot Games의 공식 사이트가 아니며, Riot Games 또는 그 계열사의 견해를 반영하지 않습니다. 전략적
          팀 전투 및 관련 자산은 Riot Games, Inc.의 상표 또는 등록 상표입니다.
        </p>
      </div>
    </footer>
  );
}
