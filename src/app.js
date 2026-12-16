import { BookingForm } from "./features/booking/BookingForm.js";
import { t } from "./i18n/index.js";

const form = document.querySelector("form");
const scenario = document.querySelector("#scenario");
const reason = form.elements.reason;
const submit = form.querySelector("[type=submit]");
const warning = document.querySelector("#warning");
const result = document.querySelector("#result");
const error = document.querySelector("#error");
const modal = document.querySelector("dialog");
const now = Date.now();
let selected = scenario.value;
let dirty = false;
let saving = false;
let onDiscard;

function getForm() {
  const count = selected === "normal" ? 2 : 3;
  return BookingForm({
    customer: {
      name: "김하늘",
      noshows: Array.from({ length: count }, (_, i) => ({ visitAt: now - (i + 1) * 86400000 })),
    },
    now,
    channel: selected === "desk" ? "desk" : "phone",
    reason: reason.value,
    saving,
    onSave: save,
    onClose: closeForm,
  });
}

function render() {
  const view = getForm();
  document.querySelector("#channel").textContent = selected === "desk" ? "데스크 접수" : "전화 접수";
  warning.hidden = !view.warning;
  warning.querySelector("strong").textContent = view.warning || "";
  warning.querySelector("p").textContent = view.reasonRequired ? t("noshow.phone_warning") : "";
  document.querySelector("#reasonField").hidden = !view.reasonRequired;
  reason.disabled = !view.reasonRequired;
  reason.required = view.reasonRequired;
  submit.disabled = view.buttons[1].disabled || !form.checkValidity();
  submit.textContent = view.buttons[1].label;
}

function finish(title, message) {
  dirty = false;
  form.hidden = true;
  result.hidden = false;
  result.querySelector("h2").textContent = title;
  result.querySelector("p").textContent = message;
}

function save({ reason: note } = {}) {
  if (saving || form.hidden) return;
  saving = true;
  render();
  const { date, time, doctor } = form.elements;
  const booking = {
    channel: selected === "desk" ? "desk" : "phone",
    date: date.value, time: time.value, doctor: doctor.value,
    customer: "김하늘", reason: note,
  };
  try {
    const key = "clinic-demo:" + crypto.randomUUID();
    sessionStorage.setItem(key, JSON.stringify(booking));
    const summary = [booking.date, booking.time, booking.doctor].join(" · ");
    finish("예약을 등록했어요", note ? summary + "\n등록 사유 · " + note : summary);
  } catch {
    error.textContent = "저장하지 못했어요. 이 탭의 저장 권한을 확인하고 다시 시도해 주세요.";
  } finally {
    saving = false;
    render();
  }
}

function reset() {
  form.reset();
  dirty = false;
  error.textContent = "";
  form.hidden = false;
  result.hidden = true;
  render();
}

function confirmDiscard(next) {
  if (!dirty) return next();
  onDiscard = next;
  modal.showModal();
}

function closeForm() {
  confirmDiscard(() => {
    form.reset();
    finish("등록을 취소했어요", "");
  });
}

document.querySelector("#reasonLabel").textContent = t("booking.reason");
document.querySelector("#hint").textContent = t("booking.reason_help");
reason.placeholder = t("booking.reason_hint");
document.querySelector("#new").onclick = reset;
document.querySelector("#close").onclick = closeForm;
document.querySelector("#keep").onclick = () => modal.close();
document.querySelector("#discard").onclick = () => {
  modal.close();
  onDiscard();
};
scenario.onchange = () => {
  const next = scenario.value;
  scenario.value = selected;
  confirmDiscard(() => {
    selected = next;
    scenario.value = next;
    reset();
  });
};
form.oninput = () => {
  dirty = true;
  error.textContent = "";
  render();
};
form.onsubmit = event => {
  event.preventDefault();
  if (form.checkValidity()) getForm().buttons[1].onPress?.();
};
reset();
