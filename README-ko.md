<div align="center">

# dsh-read-inbox

**DeepSeek Harness용 WeRead, flomo, RSS/OPML 통합 로컬 독서 인박스 플러그인: 불안정한 쿠키 수집 없이 소스 간 SHA-256 지문 중복 제거, 태그 동의어 통합, 일일 Top-5 미소화 목록 내보내기를 지원합니다.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | **한국어** | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-inbox`(Cordis 행 ID `perrylink-read-inbox`)는 로컬에 내보낸 WeRead Markdown, flomo 메모, RSS/OPML 파일을 파싱하고 문장부호 정규화 SHA-256 지문으로 중복을 제거해 일일 Top-5 미소화 발췌와 깔끔한 Markdown을 출력합니다.

## 빠른 시작

1. DSH 워크스페이스에 플러그인을 설치합니다:

```bash
dsh plugin --profile <name> add dsh-read-inbox
```

2. 프로필에 `perrylink-read-inbox`가 마운트되었는지 확인합니다:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-inbox'
```

3. 설치 후 첫 프롬프트 예시:

> 내보낸 WeRead Markdown과 flomo 노트를 독서 인박스에 동기화하고 `#Fiscal`을 `#재정`으로 통합한 뒤 오늘 먼저 소화할 미읽음 발췌 Top-5를 골라 주세요.

제거는 `dsh plugin --profile <name> remove dsh-read-inbox`로 실행합니다.

## 핵심 기능

- **3개 소스 통합 저위험 수집**: WeRead MD, flomo 내보내기, RSS/OPML을 쿠키 저장 없이 로컬 파싱.
- **소스 간 콘텐츠 지문 중복 제거**: 공백·문장부호 차이를 제거한 SHA-256으로 중복 문구를 자동 병합.
- **태그 체계 정규화**: `read_tag_normalize`로 대소문자 통일 및 다국어 동의어 일괄 통합.
- **일일 Top-5 미소화 선별**: 정보 밀도와 주석 기준으로 정렬하고 일괄 읽음 처리 및 Markdown 내보내기 지원.

## 명령어, 도구 및 UI

별도 Web UI 없이 5개의 핵심 도구를 등록합니다:

| 도구 이름 | 위험도 | 용도 |
| :--- | :--- | :--- |
| `read_sync_sources` | R1 (로컬 쓰기) | WeRead MD / flomo / RSS / OPML 가져오기 및 SHA-256 중복 제거 |
| `read_search_notes` | R0 (읽기 전용) | 키워드, 소스, 태그, 상태별 로컬 인박스 검색 |
| `read_list_unprocessed` | R1 (선택 상태 쓰기) | 일일/주간 Top-K 미소화 발췌 조회 및 선택적 일괄 읽음 표시 |
| `read_tag_normalize` | R1 (로컬 쓰기) | 동의어 매핑 테이블로 태그 표기 및 대소문자 일괄 통일 |
| `read_export_markdown` | R1 (로컬 쓰기) | 출처와 태그가 포함된 깔끔한 Markdown 요약 내보내기 |

## 설정

별도의 설정 키가 필요하지 않으며 `cordis.patch.yml`을 통해 자동 마운트됩니다:

```yaml
- insert:
    - id: perrylink-read-inbox
      name: 'dsh-read-inbox'
```

## 보안 경계 및 호환성

- **이중 축 프라이버시 경계**: 실행 격리는 `Plugin Local-Only`(쿠키 비저장, 완전 오프라인), 종단 간 경계는 `Egress: Unknown (Host-Managed)`입니다.
- **연동**: 외부 지식 저장소를 직접 덮어쓰지 않으며 `dsh-pkm`, `dsh-memento`, `dsh-ebook-desk`와 함께 사용할 수 있습니다.
- **호환성**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`, 네이티브 의존성 없음.

## 개발 및 라이선스

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) 라이선스로 배포됩니다.
