// 화면 문구 불러오기
// 화면 코드는 문구를 직접 쓰지 않고 t("noshow.warning")처럼 키로 꺼내 씁니다.
// 실제 문구는 같은 폴더의 ko.json 에 있습니다.

import ko from "./ko.json" with { type: "json" };

export function t(key, params = {}) {
  const text = key.split(".").reduce((obj, part) => obj?.[part], ko) ?? key;
  return text.replace(/\{(\w+)\}/g, (_, name) => String(params[name] ?? ""));
}
