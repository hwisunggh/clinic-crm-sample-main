// 패키지(회차권)
// 시술을 여러 번 묶어 미리 수납하는 상품입니다. 회차를 쓸 때마다 남은 횟수를 줄입니다.

// 새 패키지를 만들 때 기본으로 채워 두는 회차 수(3회권)
export const DEFAULT_SESSIONS = 3;

export function newPackage({ name, sessions = DEFAULT_SESSIONS, price }) {
  return { name, sessions, used: 0, price };
}

// 남은 회차
export function remaining(pkg) {
  return pkg.sessions - pkg.used;
}
