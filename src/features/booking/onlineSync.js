// 온라인 예약 연동
// 네이버 예약 · 카카오 채널로 들어온 예약을 클리닉CRM 예약 현황판에 넣습니다.
// 보통은 바로 확정하고, 노쇼 제한에 걸린 고객이면 「확인 대기」로 넣어 직원이 확정하게 합니다.

import { isRestricted } from "../customer/noshow.js";

export const STATUS = { CONFIRMED: "confirmed", PENDING: "pending" };

export function receiveOnlineBooking({ booking, customer, now, hospital }) {
  const restricted = isRestricted(customer, now, hospital.noshowLimit);
  return {
    ...booking,
    source: booking.channel, // "naver" | "kakao"
    status: restricted ? STATUS.PENDING : STATUS.CONFIRMED,
    alimtalk: restricted ? "pending" : "booking_confirm",
  };
}
