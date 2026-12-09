import { cacheLife } from "next/cache";
import {
  DATA_URL,
  META_URL,
  parseGameVersion,
  parseTftData,
  summarize,
  type RawTftJson,
  type TftData,
} from "./tft-data";

/**
 * Community Dragon에서 데이터를 받아 파싱한다.
 * - 빌드할 때 한 번 받아서 정적 페이지를 만든다.
 * - cacheLife("days"): 하루에 한 번 새 데이터가 있는지 다시 확인한다.
 * - 세트를 직접 고르고 싶으면 환경 변수 TFT_SET_NUMBER=17 처럼 지정한다.
 */
export async function getTftData(): Promise<TftData> {
  "use cache";
  cacheLife("days");

  const res = await fetch(DATA_URL);
  if (!res.ok) throw new Error(`TFT 데이터를 받지 못했습니다 (${res.status} ${res.statusText})`);
  const raw = (await res.json()) as RawTftJson;

  let gameVersion: string | null = null;
  try {
    const meta = await fetch(META_URL);
    if (meta.ok) gameVersion = parseGameVersion((await meta.json())?.version);
  } catch {
    // 버전 정보는 없어도 화면은 그릴 수 있다
  }

  const lastModified = res.headers.get("last-modified");
  const updatedAt = lastModified ? new Date(lastModified).toISOString() : new Date().toISOString();
  const preferred = Number(process.env.TFT_SET_NUMBER);

  const data = parseTftData(raw, {
    preferredSetNumber: Number.isFinite(preferred) && preferred > 0 ? preferred : undefined,
    gameVersion,
    updatedAt,
  });
  console.log(summarize(data));
  return data;
}

export async function getChampion(apiName: string) {
  const data = await getTftData();
  return data.champions.find((c) => c.apiName === apiName) ?? null;
}
