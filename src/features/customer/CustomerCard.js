// 고객 카드
// 예약 현황판과 고객 상세에서 고객 이름 옆에 붙는 카드입니다. 노쇼가 쌓인 고객에게 배지를 붙입니다.

import { countNoshows, isRestricted } from "./noshow.js";
import { t } from "../../i18n/index.js";

export function CustomerCard({ customer, now }) {
  const count = countNoshows(customer, now);
  const restricted = isRestricted(customer, now);

  // 노쇼 횟수 표시 (예: 노쇼 2/3회)
  const countText = `${count}/3`;

  return {
    name: customer.name,
    visits: t("customer.visits", { count: customer.visitCount }),
    badge: restricted ? t("noshow.badge") : null,
    noshowText: count > 0 ? t("noshow.count", { count: countText }) : null,
  };
}
