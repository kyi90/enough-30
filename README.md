# 충분히 괜찮은 30일

하루 한 칸씩 채우는 30일 웰니스 프로그램의 웹앱. 지금은 1주차(1~7칸)만 들어 있다.

## 실행

정적 파일만 있다. 지금은 GitHub Pages로 `main` 브랜치를 그대로 배포한다: https://kyi90.github.io/enough-30/

- `config.js`의 `ga4Id`에 GA4 측정 ID를 넣으면 이벤트가 전송된다.
- 주소 끝에 `?test=1`을 붙이면 테스트 도구(하루 넘기기, 초기화)가 보이고 GA4 전송은 꺼진다. 이벤트는 콘솔에 찍힌다.

## 화면 형식과 디자인

자매 테스트 "사이의 온도"와 같은 형식과 톤을 쓴다.

- 머리글에는 서비스 이름(누르면 메인으로), `움직임 ON/OFF`, 주차 알약이 있다.
- 사이트를 열면 저장된 진행과 상관없이 항상 메인(표지) 페이지가 먼저 나온다. 문항이나 답 카드는 없다. 소개 알약, 캐릭터와 말풍선(누르면 인사, 살짝 끌 수 있음), 큰 서비스 이름, 두 줄 소개, 알약 세 개, 아래에 버튼 하나.
  - 처음 온 사람: `시작하기`를 누르면 컨디션 체크 1번 문항으로 간다.
  - 체크를 마친 사람: `N번째 칸 이어서 하기`를 누르면 오늘의 칸 화면(기본·최소·쉬어 가기 고르기)으로 간다. 오늘 칸을 채웠거나 쉬는 날이면 버튼이 `7일 길 보기`로 바뀐다. `처음부터 다시 하기`도 여기 있다.
- 한 화면에 한 문항. 위에는 `이전`과 `n / N`, 진행 막대, 아래에는 고정된 보라색 버튼.
- 7일 길(칸 목록)은 메인이나 오늘의 칸 화면에서 들어간다. 칸을 채우거나 쉼 카드를 쓴 직후에도 이 화면으로 온다.
- 결과 화면은 상태 알약, 큰 제목, 캐릭터와 말풍선, "지금의 한 문장" 카드, 문항별 답, "오늘 바로 해볼 한 가지" 카드, 안내문, 1주차 길 소개 순서다.
- 연보라 배경(`#f4f1fb`), 보라 포인트(`#6d4bd1`), 흰 카드, Noto Sans KR, 보라색 캐릭터.

흐름: 메인(표지) → 컨디션 체크 5문항 → 결과 → 할 시간 고르기 → 오늘의 칸(모드 고르기) → 기분, 에너지, 숨 고르기, 머리 비우기, 기본 네 가지(기본 모드만), 마무리 → 7일 길. 다시 열면 메인(표지) → 오늘의 칸.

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
| `onboarding_complete` | 시간대를 고르고 첫 칸 화면으로 넘어감 | `slot` |
| `day_start` | 오늘의 칸 화면에서 모드를 골라 칸 시작 | `day` |
| `return_after_gap` | 이틀 이상 비운 뒤 칸 시작 | `gap_days`, `day` |
| `mode_select` | 오늘의 칸 화면에서 기본/최소 모드 선택 (`day_start`와 함께) | `day`, `mode` |
| `step_complete` | 세션 단계 통과 | `day`, `mode`, `step` (`mood`, `energy`, `breath`, `activity`, `basics`), (`finished_timer`) |
| `session_quit` | 세션 도중 나가기, 이름을 눌러 메인으로, 첫 단계에서 이전 | `day`, `mode`, `step` |
| `day_complete` | 칸 채우기 | `day`, `mode`, `days_since_start` |
| `rest_card_used` | 쉼 카드 사용 | `next_day`, `cards_left` |
| `week1_complete` | 7번째 칸 완료 | `span_days` |

체크 중 이탈은 `who5_step`의 `q`별 수로, 칸 안에서의 이탈은 `day_start` 대비 `step_complete`(step별)와 `day_complete`의 비율로 본다.

## 보내지 않는 것

글쓰기 내용, 기분·에너지 체크, 컨디션 체크의 답과 웰빙 지수 점수는 GA4로 보내지 않는다. 기기의 localStorage에만 저장된다.

## 유입 경로

다른 페이지(예: 관계 테스트 결과)에서 넘어올 때는 링크에 `?utm_source=between_test&utm_medium=result` 같은 UTM을 붙인다. GA4가 자동으로 유입 경로를 기록한다. 결과 화면의 "친구에게 알리기"는 `?utm_source=share&utm_medium=result`를 붙인 주소를 공유한다.

## 사이의 온도 (`between/`)

무료 관계 취향 테스트. 30일 앱의 입구다. 주소: https://kyi90.github.io/enough-30/between/

흐름: 메인(서비스 이름, 캐릭터, `검사 시작하기`. 친구 링크면 "친구는 ○○형" 안내, 지난 결과가 있으면 `지난 결과 다시 보기`) → 첫 문항 → 8문항(답 고르면 자동으로 다음) → 결과 → 친구 공유 / 결과 카드 저장 / 30일 앱 / 워크북 미리보기 → 990원 관심 버튼.

- 선택지 순서는 문항마다 다르다. 답은 유형 번호(0 거절 미루기, 1 답장 붙잡기, 2 약속 과밀)로 저장한다.
- 결과는 주 유형 + 보조 유형(2표 이상일 때) 조합 9가지와 유형별 비율(%)을 보여 준다. 동점은 마지막 문항의 답을 따른다.
- 공유 링크는 `?from=<코드>`(예: `mb` = 주 답장 붙잡기, 보조 거절 미루기)를 단다. 받은 사람에게는 "친구는 ○○형" 안내가 뜨고, 풀고 나면 두 주 유형으로 "우리 사이의 온도" 카드가 나온다. 예전 `?result=boundary` 링크도 같은 방식으로 받는다.
- 990원 버튼은 결제가 없는 관심 표시 버튼이다(`bt_checkout_click`). 전체 워크북은 세 유형 모두 `workbook.html?type=boundary|message|calendar`로 연다(본문은 `workbook-data.js`, `workbook-message.js`, `workbook-calendar.js`).
- 30일 앱 표지는 `utm_source=between_test`와 `utm_content=<유형>`으로 들어오면 유형에 맞춘 안내 문장을 보여 준다.
- GA4 ID는 상위 `config.js`를 같이 쓴다. `?test=1`이면 전송하지 않고 콘솔에 찍는다. 답변 내용은 보내지 않는다.

| 이벤트 | 시점 |
| --- | --- |
| `bt_cover_view` / `bt_cover_start` | 메인이 열림 / `검사 시작하기` (`with_friend`) |
| `bt_friend_landing` | 공유 링크로 들어옴 (`friend_type`) |
| `bt_start` | 첫 문항에 답함 (`with_friend`) |
| `bt_step` | 문항 통과 (`q` 1~8) |
| `bt_complete` / `bt_result_seen` | 결과 계산 / 결과 화면 (`type`, `combo`) |
| `bt_pair_result` | 친구 링크로 와서 결과가 나옴 (`pair`) |
| `bt_share` | 공유 (`method` native/copy, `from` dock/card/pair) |
| `bt_save_image` | 결과 카드 이미지 저장 |
| `bt_to_enough30` | 30일 앱으로 이동 (`utm_source=between_test`) |
| `bt_product_view` / `bt_workbook_tab` | 워크북 미리보기 / 탭 |
| `bt_workbook_open` / `workbook_chapter` / `workbook_download` | 전체 워크북 |
| `bt_checkout_click` | 990원 관심 버튼 |
| `bt_retake` / `bt_about` | 다시 하기 / 안내 |
