// 예약 등록 팝업
// 직원이 전화·데스크 예약을 받아 날짜와 시간을 고르고 등록합니다.
// 노쇼 제한 고객이면 위에 경고를 보여 주지만, 직원은 그래도 등록할 수 있습니다.

import { isRestricted } from "../customer/noshow.js";
import { t } from "../../i18n/index.js";

export function BookingForm({ customer, now, onSave, onClose }) {
  const warn = isRestricted(customer, now);
  return {
    title: t("booking.new_title"),
    customer: customer.name,
    warning: warn ? t("noshow.warning") : null,
    buttons: [
      { label: t("booking.close"), onPress: onClose },
      { label: warn ? t("booking.save_anyway") : t("booking.save"), onPress: onSave },
    ],
  };
}
