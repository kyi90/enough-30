# 충분히 괜찮은 30일

하루 한 칸씩 채우는 30일 웰니스 프로그램의 웹앱. 지금은 1주차(1~7칸)만 들어 있다.

## 실행

정적 파일만 있다. 지금은 GitHub Pages로 `main` 브랜치를 그대로 배포한다: https://kyi90.github.io/enough-30/

- `config.js`의 `ga4Id`에 GA4 측정 ID를 넣으면 이벤트가 전송된다.
- 주소 끝에 `?test=1`을 붙이면 테스트 도구(하루 넘기기, 초기화)가 보이고 GA4 전송은 꺼진다. 이벤트는 콘솔에 찍힌다.

## 화면 형식과 디자인

자매 테스트 "사이의 온도"와 같은 형식과 톤을 쓴다.

- 한 화면에 한 문항. 위에는 `이전`과 `n / N`, 진행 막대, 아래에는 고정된 보라색 버튼.
- 맨 앞은 메인 페이지다. 큰 제목, 캐릭터와 말풍선, 세 줄 소개, 시작하기 버튼이 있다.
- 결과 화면은 상태 알약, 큰 제목, 캐릭터와 말풍선, "지금의 한 문장" 카드, 문항별 답, "오늘 바로 해볼 한 가지" 카드, 안내문, 1주차 길 소개 순서다.
- 연보라 배경(`#f4f1fb`), 보라 포인트(`#6d4bd1`), 흰 카드, Noto Sans KR, 보라색 캐릭터.

흐름: 메인 페이지 → 컨디션 체크 5문항 → 결과 → 할 시간 고르기 → 홈(7칸 길) → 칸마다 모드 선택, 기분, 에너지, 숨 고르기, 머리 비우기, 기본 네 가지(기본 모드만), 마무리.

## GA4 이벤트

| 이벤트 | 시점 | 파라미터 |
| --- | --- | --- |
| `onboarding_start` | 메인 페이지에서 시작하기 | |
| `who5_step` | 컨디션 체크 문항을 넘어감 | `q` (1~5) |
| `who5_complete` | 5문항을 마치고 결과 보기 | |
| `who5_result_seen` | 결과 화면이 열림 | |
| `result_cta_click` | 결과 화면에서 7일 길 시작하기 | |
| `who5_retake` | 결과 화면에서 다시 체크하기 | |
| `share_click` | 결과 화면에서 친구에게 알리기 | |
| `onboarding_complete` | 시간대 선택 후 첫 칸 진입 | `slot` |
| `day_start` | 칸 시작 | `day` |
| `return_after_gap` | 이틀 이상 비운 뒤 칸 시작 | `gap_days`, `day` |
| `mode_select` | 1분/기본 모드 선택 | `day`, `mode` |
| `step_complete` | 세션 단계 통과 | `day`, `mode`, `step` (`mood`, `energy`, `breath`, `activity`, `basics`), (`finished_timer`) |
| `session_quit` | 세션 도중 나가기 | `day`, `mode`, `step` |
| `day_complete` | 칸 채우기 | `day`, `mode`, `days_since_start` |
| `rest_card_used` | 쉼 카드 사용 | `next_day`, `cards_left` |
| `week1_complete` | 7번째 칸 완료 | `span_days` |

체크 중 이탈은 `who5_step`의 `q`별 수로, 칸 안에서의 이탈은 `day_start` 대비 `step_complete`(step별)와 `day_complete`의 비율로 본다.

## 보내지 않는 것

글쓰기 내용, 기분·에너지 체크, 컨디션 체크의 답과 웰빙 지수 점수는 GA4로 보내지 않는다. 기기의 localStorage에만 저장된다.

## 유입 경로

다른 페이지(예: 관계 테스트 결과)에서 넘어올 때는 링크에 `?utm_source=between_test&utm_medium=result` 같은 UTM을 붙인다. GA4가 자동으로 유입 경로를 기록한다. 결과 화면의 "친구에게 알리기"는 `?utm_source=share&utm_medium=result`를 붙인 주소를 공유한다.
