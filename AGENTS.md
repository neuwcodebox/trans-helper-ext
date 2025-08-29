# AGENTS.md

이 문서는 "trans-helper-ext" 웹 브라우저 확장 프로그램 개발을 위한 지침과 기록을 담고 있습니다.

## 목표

`<code>` 태그는 종종 브라우저의 내장 번역 기능에 의해 문장의 흐름에서 분리되어 번역의 자연스러움을 해칩니다. 이 확장 프로그램의 핵심 목표는 `<code>` 태그를 일반 텍스트(큰따옴표로 감싸진)로 변환함으로써, 해당 부분이 주변 텍스트와 자연스럽게 연결되어 문장 전체가 하나의 단위로 매끄럽게 번역되도록 만드는 것입니다.

## 핵심 기능

-   페이지 내의 모든 `<code>...</code>` 태그를 `` `...` `` 텍스트로 변환합니다.
-   단, `<pre>` 태그 내에 위치한 `<code>` 태그는 변환 대상에서 제외합니다.
-   사용자가 확장 프로그램 아이콘을 클릭할 때 기능이 동작합니다.

## 기술 스택 및 아키텍처

-   **Manifest Version**: 3
-   **Core Logic**: Vanilla JavaScript
-   **Architecture**:
    -   `background.js`: 아이콘 클릭 이벤트를 처리하고 `content.js`를 주입합니다. (Service Worker)
    -   `content.js`: 실제 DOM을 순회하며 텍스트를 변환합니다.
-   **Target Browsers**: Chrome, Edge, Firefox

## 커밋 메시지 규칙

이 프로젝트의 커밋 메시지는 Conventional Commits 명세를 따릅니다.
자세한 내용은 다음 링크를 참고하세요: https://www.conventionalcommits.org/

## 작업 계획

1.  [완료] `AGENTS.md` 파일 생성
2.  [완료] `manifest.json` 파일 생성 (Manifest V3)
3.  [완료] `background.js` 파일 생성
4.  [완료] `content.js` 파일 생성
5.  [대기] 아이콘 파일 (icon16.png, icon48.png, icon128.png) 추가
6.  [대기] 브라우저별 테스트 및 디버깅