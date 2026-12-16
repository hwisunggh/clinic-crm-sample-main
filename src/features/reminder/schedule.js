// 예약 안내 알림톡 발송 시점
// 예약이 잡히면 언제 안내 알림톡을 보낼지 정합니다. 문구는 templates/alimtalk/reminder.txt 에 있습니다.

// 예약 며칠 전에 안내를 보내는지
export const REMIND_DAYS_BEFORE = 3;

// 몇 시에 보내는지(24시간제)
export const REMIND_SEND_HOUR = 10;

const DAY = 1000 * 60 * 60 * 24;

// 예약 일시를 받아 안내 발송 시각을 돌려줍니다.
export function remindAt(visitAt) {
  const d = new Date(visitAt - REMIND_DAYS_BEFORE * DAY);
  d.setHours(REMIND_SEND_HOUR, 0, 0, 0);
  return d;
}
