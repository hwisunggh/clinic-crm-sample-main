// 노쇼 제한 규칙
// 이 고객의 온라인 예약을 제한해야 하는지 판단합니다.
// 병원이 「사유 인정」으로 처리한 노쇼는 세지 않습니다.

import { NOSHOW_LIMIT, NOSHOW_WINDOW_DAYS } from "../../config/policy.js";

const DAY = 1000 * 60 * 60 * 24;

// 집계 기간 안에서 세는 노쇼 횟수
export function countNoshows(customer, now) {
  return customer.noshows.filter(
    (n) => !n.excused && now - n.visitAt <= NOSHOW_WINDOW_DAYS * DAY
  ).length;
}

// 노쇼 횟수가 기준 이상이면 제한합니다. 병원이 설정에서 바꾼 값이 있으면 그 값을 씁니다.
export function isRestricted(customer, now, hospitalLimit = NOSHOW_LIMIT) {
  return countNoshows(customer, now) >= hospitalLimit;
}
