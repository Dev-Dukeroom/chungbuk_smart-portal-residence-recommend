# chungbuk_smart-portal-residence-recommend

충청북도 스마트시티 데이터포털의 **정주 환경 추천** 서비스 프론트엔드입니다.

## 기술 스택

- Vue 3
- Vue CLI 5
- Vue Router 4
- SCSS

## 요구 사항

- Node.js 16 이상
- npm

## 설치 및 실행

```bash
npm install
npm run serve
```

로컬 개발 서버: `http://localhost:8080/datahub/dataportal/residence-recommend/`

## 빌드

```bash
# 프로덕션 빌드
npm run build

# 개발 모드 빌드
npm run build-dev
```

빌드 결과물은 `dist/` 디렉터리에 생성됩니다.

## 배포 경로

`/datahub/dataportal/residence-recommend`

## 관련 프로젝트

- [chungbuk_smart_portal](../chungbuk_smart_portal) — 공개 데이터포털
- [chungbuk-smart-portal-admin](../chungbuk-smart-portal-admin) — 관리자 CMS

## 스크립트

| 명령어 | 설명 |
|--------|------|
| `npm run serve` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run build-dev` | 개발 모드 빌드 |
| `npm run lint` | ESLint 검사 |
