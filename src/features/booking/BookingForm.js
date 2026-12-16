import { countNoshows, isRestricted } from "../customer/noshow.js";
import { NOSHOW_WINDOW_DAYS } from "../../config/policy.js";
import { t } from "../../i18n/index.js";

export function BookingForm({
  customer, now, onSave, onClose, channel = "desk", reason = "", saving = false,
}) {
  const warn = isRestricted(customer, now);
  const required = channel === "phone" && warn;
  const trimmed = reason.trim();
  const disabled = saving || (required && !trimmed);
  const save = required ? () => onSave({ reason: trimmed }) : onSave;
  const warning = warn ? t("noshow.warning", {
    days: NOSHOW_WINDOW_DAYS,
    count: countNoshows(customer, now),
  }) : null;
  const saveLabel = channel === "phone"
    ? t("booking.phone_save")
    : t(warn ? "booking.save_anyway" : "booking.save");

  return {
    title: t("booking.new_title"),
    customer: customer.name,
    warning,
    reasonRequired: required,
    buttons: [
      { label: t("booking.close"), onPress: onClose },
      {
        label: saveLabel,
        disabled,
        onPress: disabled ? null : save,
      },
    ],
  };
}
