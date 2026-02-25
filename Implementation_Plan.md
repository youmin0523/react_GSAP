# Implementation Plan

## 1. 아키텍처 및 의존성

- **Frontend App**: Vite + React 환경
- **IDE 설정 (VS Code)**: `.jsx` 파일(또는 `.js` 파일)에서 React 문법 자동완성과 가져오기(Auto Import)가 원활하도록 프로젝트 루트에 `jsconfig.json`을 구성하고, Emmet 자동완성 사용을 위해 `.vscode/settings.json` 설정 적용.
- **Component**: `Contact.jsx`의 내부 데이터 렌더링 오류. `socials` 배열 누락 및 경로 에러.

## 2. 데이터 흐름 구조 (Data Flow)

- `Works.jsx (Component Layer) -> import { Icon } from '@iconify/react' -> Node_modules (라이브러리 로드) -> Vite Import Server -> 화면 랜더링`
- **Component Data Flow (Contact)**
  - `src/constants/index.js (Data)` -> export `socials` 배열 -> `Contact.jsx`에서 `socials.map()`으로 Social Media 링크 화면에 랜더링
  - `src/components/Marquee.jsx (Component)` -> `Contact.jsx`에서 상대 경로(`../components/Marquee`)로 Import하여 표시
- **IDE Intellisense**
  1. `VS Code Language Server`가 `jsconfig.json`을 탐색하여 `/src` 하위 파일의 의존성 구조를 캐싱함.
  2. `.vscode/settings.json`에 의해 사용자가 `.jsx` 내에서 `div` 입력 후 `Tab` 키를 누르면 Emmet 모듈이 가동되어 `<div></div>`로 변환시켜 자동완성을 수행함.

## 3. 테스트 및 적용 플랜

- [주의] 추가 패키지 설치로 인한 node_modules 용량 증가
- 개발 서버가 제대로 모듈을 감지하지 못할 경우, `Vite dev server`를 수동으로 재시작하여 캐시를 무효화(invalidate)하는 과정 필요.
- **[중요] 개발 환경 설정 적용**: 사용자는 VS Code 창을 완전히 닫고 다시 열거나, `Ctrl + Shift + P` 후에 `Developer: Reload Window`를 입력해 새 설정을 활성화해야 자동완성이 올바르게 동작함.
