# 한국어 저널 원고 동기화

`sample-column.json`을 복사해 원고의 고유한 `slug`, `koreanTitle`, `body`, 원문 `sourceUrl`과 분류를 지정하세요. 샘플은 검증용입니다. 실제로 가져올 원고에서는 `sample` 필드를 제거하세요. 준비된 영문이 있으면 `english`에 제목, 요약, 핵심 내용과 본문을 넣으세요.

- 오프라인 원고 검증 및 내보내기 `python scripts/sync_journal.py --from-inbox --export-public --check`
- Naver 게시물 가져오기 `python scripts/sync_journal.py --from-naver <게시물-URL> --check`
- WordPress 최신 10건 가져오기 `python scripts/sync_journal.py --from-wp --check`

Naver와 WordPress 수집에는 네트워크와 `beautifulsoup4`가 필요합니다. 온라인 수집에서만 `OPENAI_API_KEY` 또는 `ANTHROPIC_API_KEY`로 번역 초안을 생성할 수 있습니다. 둘 다 설정하면 OpenAI를 사용합니다. 모델은 각각 `OPENAI_JOURNAL_MODEL`, `ANTHROPIC_JOURNAL_MODEL`로 지정할 수 있습니다. 키가 없거나 로컬 원고에 영문이 없으면 출처 링크와 번역 대기 안내가 생성됩니다. 이미 수집한 글을 수정하려면 동일한 `slug`와 영문 원고를 로컬 인박스에 넣으세요.

`reviewedBy`는 검토 담당자 필드입니다. 원고 및 번역 초안의 임상 검토 완료 여부는 게시 전에 편집자가 확인해야 합니다.
