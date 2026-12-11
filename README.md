# 충분히 괜찮은 30일

하루 한 칸씩 채우는 30일 웰니스 프로그램의 웹앱. 지금은 1주차(1~7칸)만 들어 있다.

## 실행

정적 파일만 있다. `index.html`을 아무 정적 호스팅(Vercel, Cloudflare Pages, Netlify 등)에 올리면 된다.

- `config.js`의 `ga4Id`에 GA4 측정 ID를 넣으면 이벤트가 전송된다.
- 주소 끝에 `?test=1`을 붙이면 테스트 도구(하루 넘기기, 초기화)가 보이고 GA4 전송은 꺼진다. 이벤트는 콘솔에 찍힌다.

## GA4 이벤트

| 이벤트 | 시점 | 파라미터 |
| --- | --- | --- |
| `onboarding_start` | 소개 화면에서 시작하기 | |
| `who5_complete` | 웰빙 지수 5문항 완료 | |
| `who5_result_seen` | 결과 화면 통과 | |
| `onboarding_complete` | 시간대 선택 후 첫 칸 진입 | `slot` |
| `day_start` | 칸 시작 | `day` |
| `return_after_gap` | 이틀 이상 비운 뒤 칸 시작 | `gap_days`, `day` |
| `mode_select` | 1분/기본 모드 선택 | `day`, `mode` |
| `step_complete` | 세션 단계 통과 | `day`, `mode`, `step`, (`finished_timer`) |
| `session_quit` | 세션 도중 나가기 | `day`, `mode`, `step` |
| `day_complete` | 칸 채우기 | `day`, `mode`, `days_since_start` |
| `rest_card_used` | 쉼 카드 사용 | `next_day`, `cards_left` |
| `week1_complete` | 7번째 칸 완료 | `span_days` |

이탈 지점은 `day_start` 대비 `step_complete`(step별)와 `day_complete`의 비율로 본다.

## 보내지 않는 것

글쓰기 내용, 기분·에너지 체크, 웰빙 지수 점수는 GA4로 보내지 않는다. 기기의 localStorage에만 저장된다.

## 유입 경로

다른 페이지(예: 관계 테스트 결과)에서 넘어올 때는 링크에 `?utm_source=between_test&utm_medium=result` 같은 UTM을 붙인다. GA4가 자동으로 유입 경로를 기록한다.
