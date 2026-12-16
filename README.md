# clinic-crm-sample

가상 병원 CRM 「클리닉CRM」의 실습용 샘플 저장소입니다. 병원 직원이 쓰는 예약 · 고객 관리 기능 일부만 옮겨 왔습니다.
저장소 루트에서 `python3 -m http.server 8081 --bind 127.0.0.1` 실행 후 브라우저에서 `http://127.0.0.1:8081`을 엽니다.
상단에서 전화와 데스크 접수를 선택합니다. 가상 예약과 사유는 현재 탭의 sessionStorage에 저장됩니다.

> 베가스CRM · 한차트Cloud 공개 기능 목록(trustnhope.com, 2026-12-05 확인)을 본뜬 실습용 가정입니다. 실제 제품의 화면 · 코드가 아닙니다.

## 저장소 지도

| 무엇을 찾나 | 어디를 보나 | 들어 있는 것 |
|---|---|---|
| 정책 값 | `src/config/` | 서비스 규칙을 숫자로 정해 둔 파일. `policy.js`는 노쇼 제한, `session.js`는 직원 로그인 규칙 |
| 고객 화면 | `src/features/customer/` | `CustomerCard.js`(고객 카드 · 배지), `noshow.js`(노쇼 제한 판단) |
| 예약 | `src/features/booking/` | `onlineSync.js`(네이버 · 카카오 예약 연동), `BookingForm.js`(직원이 예약 등록) |
| 패키지 | `src/features/package/` | 회차권 상품 |
| 알림 발송 | `src/features/reminder/` | 예약 안내 알림톡을 언제 보낼지 정하는 코드 |
| 화면 문구 | `src/i18n/ko.json` | 배지 · 경고 · 버튼 · FAQ 문구. 화면 코드는 `t("noshow.warning")`처럼 키로 꺼내 씁니다 |
| 알림 문구 | `templates/` | `alimtalk/` 카카오 알림톡, `sms/` 문자 템플릿 |
| 약관 · 문서 | `docs/` | 병원용 서비스 이용약관 발췌 |

```
clinic-crm-sample/
├─ src/
│  ├─ config/          정책 값
│  ├─ features/
│  │  ├─ customer/     고객 카드와 노쇼 규칙
│  │  ├─ booking/      예약 연동과 예약 등록
│  │  ├─ package/      패키지(회차권)
│  │  └─ reminder/     알림톡 발송 시점
│  └─ i18n/            화면 문구
├─ templates/          알림톡 · 문자 문구
└─ docs/               약관
```

## 읽는 요령

- 숫자로 된 규칙은 먼저 `src/config/`에서 찾고, 그 이름을 다시 검색해 어디서 쓰는지 따라갑니다.
- 같은 숫자라도 뜻이 다를 수 있습니다. 변수 이름과 주석을 같이 읽습니다.
- 직원 · 고객에게 보이는 글은 `src/i18n/`과 `templates/`, `docs/`에 나뉘어 있습니다. 숫자 대신 말로 적힌 표현도 있습니다.
