/* ============================================================
   projects.js — 시공기술사례 데이터 (자동 생성 파일 · 직접 고치지 마세요)

   생성: node tools/rebuild-cases.js --write --sync-drafts
   정본: Vault/에릭_vault/Raw/노출콘 시공기술사례/*.md   (에릭 검수본)
         └ 이미지 분류(대표사진 / 시공전 / 시공중 / 시공후)와 그 순서
         Wiki/홈페이지/발행대기/*.md
         └ 제목 · 요약 · 기술 본문

   · Raw 에 없는 사례는 되살리지 않습니다. 지워진 사례는 의도적으로 지운 것입니다.
   · 없어진 사례의 id 는 RETIRED_PROJECT_IDS 에 남겨 주소가 죽지 않게 합니다.
   · 사진을 바꾸려면 이 파일이 아니라 Raw 노트를 고치고 도구를 다시 실행하세요.
   ============================================================ */

const PROJECT_ALIASES = {
  "obsidian-case-026-concrete-wall-art-hypertexture-ink-wash-gradient-spray": "obsidian-case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray",
  "obsidian-case-027-exposed-concrete-interior-restoration-before-after": "obsidian-case-026-exposed-concrete-interior-restoration-before-after"
};

const RETIRED_PROJECT_IDS = [
  "concrete-case-013-stain-repair",
  "concrete-case-003-euroform-airless-spray",
  "concrete-case-025-sample-mockup",
  "jeju-starlight-park-001",
  "jeju-parking-injection-001",
  "jeju-wall-crack-001",
  "seogwipo-nh-001",
  "seongsan-sincheon-ivory-001",
  "jeju-kcg-office-001",
  "jisan-lightgray-001",
  "jeju-surface-001",
  "jeju-surface-002",
  "jeju-surface-003",
  "jeju-crack-004",
  "jeju-injection-005",
  "jeju-surface-006",
  "jeju-crack-007",
  "jeju-surface-008",
  "jeju-surface-009",
  "jeju-surface-010",
  "jeju-surface-011",
  "jeju-surface-012",
  "jeju-surface-013",
  "jeju-surface-014",
  "jeju-surface-015",
  "jeju-crack-016",
  "jeju-crack-017",
  "jeju-crack-018",
  "jeju-crack-019",
  "jeju-crack-020",
  "jeju-crack-021",
  "jeju-crack-022",
  "jeju-crack-023",
  "jeju-injection-024",
  "jeju-injection-025",
  "jeju-injection-026",
  "jeju-injection-027",
  "jeju-injection-028",
  "jeju-injection-029",
  "jeju-injection-030",
  "jeju-injection-031",
  "jeju-injection-032",
  "obsidian-case-025-exposed-concrete-repair-sample-mockup-color-matching",
  "obsidian-case-023-exposed-concrete-jeju-honeycomb-repair-scraping-pattern-coating",
  "obsidian-case-021-exposed-concrete-large-hole-crack-mapei-cd1-repair-jointline",
  "obsidian-case-019-exposed-concrete-plaster-patch-repair-conche-repair",
  "obsidian-case-018-exposed-concrete-crack-repair-conche-middlegray-ivory",
  "obsidian-case-016-exposed-concrete-color-tone-demo-iron-oxide-white-cement",
  "obsidian-case-003-euroform-exposed-concrete-airless-spray-500sqm",
  "obsidian-case-046-jeju-hyeopjae-uhpc-panel-crack-repair"
];

const PROJECTS = [
  {
    "id": "obsidian-case-062-jeju-nohyeong-concrete-spalling-rebar-corrosion-mortar-repair",
    "source": "obsidian",
    "case_no": "062",
    "source_note": "data/case-sources/062.md",
    "draft_file": "data/case-sources/062.md",
    "review_required": false,
    "title": "제주 노형동 콘크리트 박락 긴급보수 - 철근 녹전환·고강도 보수몰탈 단면복구",
    "location": "제주시 노형동",
    "building": "",
    "category": "단면복구",
    "date": "2026-12-31",
    "period": "",
    "summary": "제주시 노형동 창호 상부 콘크리트 박락·철근 노출 긴급보수 사례. 철근 녹 제거와 녹전환제 도포 후 마페이 CD1 고강도 보수몰탈 단면복구·면보정·수성페인트로 마감했습니다.",
    "problem": "• 철근 부식 팽창이 콘크리트 박락을 일으킵니다. 창호 상부처럼 수분과 습기가 모이기 쉬운 부위는 콘크리트 탄산화나 염화물 침투, 피복 부족이 겹치면 내부 철근의 부동태 피막이 깨지면서 부식이 시작됩니다. • 떨어진 콘크리트만 몰탈로 메우면 재박락합니다. 철근이 녹슬면 부피가 팽창해 주변 콘크리트를 안쪽에서 밀어냅니다. 들뜬 녹을 그대로 덮으면 부식이 계속 진행돼 보수 부위가 다시 들뜨거나 떨어져 나갑니다. • 녹 제거 → 방청·녹전환 → 단면복구 → 면보정·마감 순서로 철근 주변의 부식 요인을 먼저 처리하고, 알칼리성 고강도 시멘트계 보수몰탈로 철근 보호 환경을 되살리는 것이 핵심입니다.",
    "method": "1. 철근 녹 처리 — 노출된 철근 표면의 들뜬 녹과 스케일을 브러시로 물리적으로 제거한 뒤, 타스 블랙타스 녹전환제를 도포해 잔존 산화물을 안정화했습니다. 2. 프라이머 도포 — 박락 부위와 기존 콘크리트 접착면에 프라이머를 도포해 보수몰탈과의 부착력을 확보했습니다. 3. 고강도 보수몰탈 단면 보수 — 마페이 CD1(MAPEI Planitop CD1) 고강도 보수몰탈로 탈락된 콘크리트 단면을 밀실하게 복구했습니다. 4. 면보정 — 단면 복구면과 주변 기존 면의 경계 단차를 줄이기 위해 아크릴 릭필러로 표면을 고르게 보정했습니다. 5. 도장 마감 — 면보정 건조 후 주변 색상과 어우러지도록 수성페인트 도장으로 최종 마감했습니다.",
    "result": "",
    "sections": [
      {
        "heading": "시공 개요",
        "paragraphs": [
          "• 공사명: 제주도 콘크리트 박락 긴급보수 (제주시 노형동)",
          "• 보수 부위: 창호 상부 주변 콘크리트 박락 및 철근 노출부",
          "• 보수 목적: 노출 철근의 녹 처리와 박락 단면 복구",
          "• 보수 공법: 고강도 보수몰탈 단면복구",
          "• 주요 자재: 타스 블랙타스(녹전환제), 프라이머, 마페이 CD1(고강도 보수몰탈), 아크릴 릭필러, 수성페인트",
          "• 시공일: 2026.12.31",
          "• 시공사: (주)아인산업안전"
        ]
      },
      {
        "heading": "시공 방법 / 공정",
        "paragraphs": [
          "1. 철근 녹 처리 — 노출된 철근 표면의 들뜬 녹과 스케일을 브러시로 물리적으로 제거한 뒤, 타스 블랙타스 녹전환제를 도포해 잔존 산화물을 안정화했습니다.",
          "2. 프라이머 도포 — 박락 부위와 기존 콘크리트 접착면에 프라이머를 도포해 보수몰탈과의 부착력을 확보했습니다.",
          "3. 고강도 보수몰탈 단면 보수 — 마페이 CD1(MAPEI Planitop CD1) 고강도 보수몰탈로 탈락된 콘크리트 단면을 밀실하게 복구했습니다.",
          "4. 면보정 — 단면 복구면과 주변 기존 면의 경계 단차를 줄이기 위해 아크릴 릭필러로 표면을 고르게 보정했습니다.",
          "5. 도장 마감 — 면보정 건조 후 주변 색상과 어우러지도록 수성페인트 도장으로 최종 마감했습니다."
        ]
      },
      {
        "heading": "문제 / 기술적 판단",
        "paragraphs": [
          "• 철근 부식 팽창이 콘크리트 박락을 일으킵니다. 창호 상부처럼 수분과 습기가 모이기 쉬운 부위는 콘크리트 탄산화나 염화물 침투, 피복 부족이 겹치면 내부 철근의 부동태 피막이 깨지면서 부식이 시작됩니다.",
          "• 떨어진 콘크리트만 몰탈로 메우면 재박락합니다. 철근이 녹슬면 부피가 팽창해 주변 콘크리트를 안쪽에서 밀어냅니다. 들뜬 녹을 그대로 덮으면 부식이 계속 진행돼 보수 부위가 다시 들뜨거나 떨어져 나갑니다.",
          "• 녹 제거 → 방청·녹전환 → 단면복구 → 면보정·마감 순서로 철근 주변의 부식 요인을 먼저 처리하고, 알칼리성 고강도 시멘트계 보수몰탈로 철근 보호 환경을 되살리는 것이 핵심입니다."
        ]
      },
      {
        "heading": "시공 포인트",
        "paragraphs": [
          "• 물리적 녹 제거 선행: 녹전환제를 적용하더라도 느슨하게 들뜬 녹층과 스케일은 브러시로 먼저 긁어내야 방청·녹전환 효과가 제대로 발휘됩니다.",
          "• 접착면 관리와 프라이머 적용: 녹전환제는 철근 중심으로 도포하고, 보수몰탈이 붙을 기존 콘크리트 면은 이물질을 정리한 뒤 프라이머를 적용해 부착 불량을 방지했습니다.",
          "• 고강도 단면복구재 선정: 창호 상부 천장면(상향 시공 부위)에서는 처짐 없이 밀착되고 부착강도와 압축강도가 안정적인 보수몰탈(마페이 CD1)로 단면을 복구했습니다.",
          "• 시각적 이질감 최소화: 단면복구 후 아크릴 릭필러로 미세 요철과 경계면을 보정하고 수성페인트로 마감해 실내 창호 상부 외관을 깔끔하게 정돈했습니다."
        ]
      },
      {
        "heading": "확인할 점",
        "paragraphs": [
          "• 육안으로 박락된 부분만 보지 말고, 인접 부위도 타진해 들뜸이 진행 중인지 함께 확인하는 것이 안전합니다.",
          "• 창호 주변은 외부 코킹 노후나 결로·누수로 수분이 재유입될 수 있으므로, 재발 방지를 위해 창호 주위 방수·실링 상태 점검을 병행하는 것이 좋습니다.",
          "• 철근 단면 손실이 크거나 보·슬래브 등 주요 구조부재의 내력 저하가 의심되는 경우에는 단순 단면복구와 별도로 구조검토를 진행해야 합니다."
        ]
      },
      {
        "heading": "자주 묻는 질문",
        "paragraphs": [
          "• 콘크리트 박락으로 철근이 드러났을 때 보수몰탈로 바로 덮으면 안 되나요? 안 됩니다. 철근의 녹을 제거하고 방청·녹전환 처리 없이 몰탈만 덧바르면 내부 부식 팽창이 계속 진행되어 같은 자리나 인접 부위가 다시 들뜨고 박락됩니다.",
          "• 녹전환제(블랙타스)를 바르면 브러시로 녹을 벗기지 않아도 되나요? 아닙니다. 녹전환제는 물리적 녹 제거를 대신하지 않습니다. 느슨한 녹과 스케일을 브러시로 먼저 제거한 뒤 잔존 산화물 안정화와 재부식 억제를 위해 녹전환제를 도포합니다.",
          "• 창호 상부 콘크리트 박락 단면복구에는 어떤 자재를 사용했나요? 이번 제주 노형동 현장에서는 타스 블랙타스 녹전환제, 프라이머, 마페이 CD1 고강도 보수몰탈(KS F 4042 계열 단면복구재), 아크릴 릭필러, 수성페인트를 공정 순서에 맞춰 적용했습니다.",
          "• 박락 부위 보수만으로 충분한지, 구조보강이 필요한지 어떻게 구분하나요? 표층 피복 탈락과 경미한 철근 녹은 단면복구로 대응할 수 있지만, 철근 단면 손실이 크거나 구조균열·처짐·반복 박락이 동반된 경우에는 구조검토 후 탄소섬유시트(CFRP)나 강재보강 등 구조보강 여부를 판단해야 합니다."
        ]
      },
      {
        "heading": "참고 기준 및 관련 자료",
        "paragraphs": [
          "• KS F 4042 — 콘크리트 구조물 보수용 폴리머 시멘트 모르타르",
          "• MAPEI Planitop CD1 Technical Data Sheet (제조사 기술자료)",
          "• 당사 기술자료: 철근부식 및 콘크리트 박락 보수공법 · 제주 해안지역 콘크리트 염해·철근부식·박락의 원인과 보수공법 선정"
        ]
      }
    ],
    "representative_image": "assets/images/case-studies/case-062-jeju-nohyeong-concrete-spalling-rebar-corrosion-mortar-repair/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-062-jeju-nohyeong-concrete-spalling-rebar-corrosion-mortar-repair/before-01.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-062-jeju-nohyeong-concrete-spalling-rebar-corrosion-mortar-repair/process-01.jpg",
      "assets/images/case-studies/case-062-jeju-nohyeong-concrete-spalling-rebar-corrosion-mortar-repair/process-02.jpg",
      "assets/images/case-studies/case-062-jeju-nohyeong-concrete-spalling-rebar-corrosion-mortar-repair/process-03.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-062-jeju-nohyeong-concrete-spalling-rebar-corrosion-mortar-repair/after-01.jpg",
      "assets/images/case-studies/case-062-jeju-nohyeong-concrete-spalling-rebar-corrosion-mortar-repair/representative.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-062-jeju-nohyeong-concrete-spalling-rebar-corrosion-mortar-repair/representative.jpg",
    "after": "assets/images/case-studies/case-062-jeju-nohyeong-concrete-spalling-rebar-corrosion-mortar-repair/after-01.jpg",
    "before": "assets/images/case-studies/case-062-jeju-nohyeong-concrete-spalling-rebar-corrosion-mortar-repair/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-062-jeju-nohyeong-concrete-spalling-rebar-corrosion-mortar-repair/representative.jpg"
    ],
    "representative_alt": "제주 노형동 창호 상부 콘크리트 박락 단면복구 및 수성페인트 도장 마감 완료 사진",
    "blog_url": "https://blog.naver.com/ainsafe/224539148057"
  },
  {
    "id": "obsidian-case-061-stairwell-landing-h-beam-reinforcement-three-point-support",
    "source": "obsidian",
    "case_no": "061",
    "source_note": "data/case-sources/061.md",
    "draft_file": "data/case-sources/061.md",
    "review_required": false,
    "title": "계단실 H빔 보강 - 캔틸레버 계단참 3점지지 강재보강",
    "location": "",
    "building": "",
    "category": "강재보강",
    "date": "",
    "period": "",
    "summary": "리모델링 현장 계단참 H빔 보강 사례. 방청 도장, 동바리 지지, 볼트 접합·앵커 고정, 도장 마감으로 캔틸레버를 3점지지했습니다.",
    "problem": "• 캔틸레버 계단참은 고정단에 하중이 모입니다. 휨모멘트는 고정단에서, 처짐은 자유단에서 가장 큽니다. 보행으로 반복하중과 진동을 받는 부위입니다. • 받침점을 늘려 3점지지로 바꿨습니다. 계단실 양쪽 벽체에 H빔을 걸어 2점을 만들고, 자유단 쪽에서 1점을 더 받쳐 하중을 나눠 보냅니다. • 지지 간격이 짧아지면 처짐과 보행 진동을 줄이는 데 유리합니다.",
    "method": "1. 자재 준비·방청 도장 — H빔 부재와 부속철물을 현장 외부 작업장에서 방청 도장했습니다. 2. H빔 설치 — 동바리로 계단참을 받친 상태에서 H빔을 볼트 접합하고 앵커로 고정했습니다. 3. 마감 도장 — 설치한 H빔을 벽체·천장 색상에 맞춰 도장 마감했습니다.",
    "result": "",
    "sections": [
      {
        "heading": "시공 개요",
        "paragraphs": [
          "• 현장: 리모델링공사 중 계단 보강",
          "• 보강 부위: 계단실 상부 (계단참 하부)",
          "• 보강 목적: 계단참 구조 보강",
          "• 보강 공법: H빔 설치 보강공법 (볼트 접합·앵커 고정)",
          "• 주요 자재: H빔, 접합 플레이트, 앵커볼트, 방청 하도, 마감 도장재",
          "• 시공 기간: 2026.12.21 ~ 2026.12.28"
        ]
      },
      {
        "heading": "시공 방법 / 공정",
        "paragraphs": [
          "1. 자재 준비·방청 도장 — H빔 부재와 부속철물을 현장 외부 작업장에서 방청 도장했습니다.",
          "2. H빔 설치 — 동바리로 계단참을 받친 상태에서 H빔을 볼트 접합하고 앵커로 고정했습니다.",
          "3. 마감 도장 — 설치한 H빔을 벽체·천장 색상에 맞춰 도장 마감했습니다."
        ]
      },
      {
        "heading": "문제 / 기술적 판단",
        "paragraphs": [
          "• 캔틸레버 계단참은 고정단에 하중이 모입니다. 휨모멘트는 고정단에서, 처짐은 자유단에서 가장 큽니다. 보행으로 반복하중과 진동을 받는 부위입니다.",
          "• 받침점을 늘려 3점지지로 바꿨습니다. 계단실 양쪽 벽체에 H빔을 걸어 2점을 만들고, 자유단 쪽에서 1점을 더 받쳐 하중을 나눠 보냅니다.",
          "• 지지 간격이 짧아지면 처짐과 보행 진동을 줄이는 데 유리합니다."
        ]
      },
      {
        "heading": "시공 포인트",
        "paragraphs": [
          "• 설치 중에는 동바리로 계단참을 먼저 받쳐, 보강재가 하중을 나눠 받을 수 있게 합니다.",
          "• 벽체 앵커는 기존 콘크리트의 강도와 연단거리를 확인하고 시공합니다.",
          "• 좁은 계단실에서는 볼트 접합이 화기 작업을 줄이고 시공오차를 현장에서 맞추기 쉽습니다.",
          "• 제주 해풍 환경을 고려해 반입 전에 방청 도장을 하고, 설치 후 도장 마감합니다."
        ]
      },
      {
        "heading": "확인할 점",
        "paragraphs": [
          "• 받침점이 추가되면 기존 계단참의 힘 흐름이 달라지므로, 부재 크기와 정착 방법은 현장별 구조검토로 정해야 합니다."
        ]
      },
      {
        "heading": "자주 묻는 질문",
        "paragraphs": [
          "• 캔틸레버 계단참은 어떻게 보강하나요? 이 현장은 계단실 양쪽 벽체에 H빔을 걸고 자유단 쪽을 한 번 더 받쳐 3점지지로 보강했습니다. 방법과 부재 크기는 현장별 구조검토로 정합니다.",
          "• H빔 보강 공사는 어떤 순서로 하나요? 방청 도장, 동바리 지지, H빔 볼트 접합과 앵커 고정, 마감 도장 순서로 진행했습니다.",
          "• H빔을 설치할 때 동바리는 왜 받치나요? 계단참을 먼저 받쳐 하중을 잠시 덜어낸 상태에서 끼워야 보강재가 하중을 나눠 받을 수 있기 때문입니다.",
          "• 해안 지역에서 강재보강을 해도 녹슬지 않나요? 방청 하도와 마감 도장으로 부식을 늦추지만 영구적이지는 않으므로, 도막 상태를 주기적으로 확인해야 합니다."
        ]
      }
    ],
    "representative_image": "assets/images/case-studies/case-061-stairwell-landing-h-beam-reinforcement-three-point-support/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-061-stairwell-landing-h-beam-reinforcement-three-point-support/before-01.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-061-stairwell-landing-h-beam-reinforcement-three-point-support/process-01.jpg",
      "assets/images/case-studies/case-061-stairwell-landing-h-beam-reinforcement-three-point-support/process-02.jpg",
      "assets/images/case-studies/case-061-stairwell-landing-h-beam-reinforcement-three-point-support/process-03.jpg",
      "assets/images/case-studies/case-061-stairwell-landing-h-beam-reinforcement-three-point-support/process-04.jpg",
      "assets/images/case-studies/case-061-stairwell-landing-h-beam-reinforcement-three-point-support/process-05.jpg",
      "assets/images/case-studies/case-061-stairwell-landing-h-beam-reinforcement-three-point-support/process-06.jpg",
      "assets/images/case-studies/case-061-stairwell-landing-h-beam-reinforcement-three-point-support/process-07.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-061-stairwell-landing-h-beam-reinforcement-three-point-support/after-01.jpg",
      "assets/images/case-studies/case-061-stairwell-landing-h-beam-reinforcement-three-point-support/representative.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-061-stairwell-landing-h-beam-reinforcement-three-point-support/representative.jpg",
    "after": "assets/images/case-studies/case-061-stairwell-landing-h-beam-reinforcement-three-point-support/after-01.jpg",
    "before": "assets/images/case-studies/case-061-stairwell-landing-h-beam-reinforcement-three-point-support/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-061-stairwell-landing-h-beam-reinforcement-three-point-support/representative.jpg"
    ],
    "representative_alt": "계단실 계단참 하부 H빔 강재보강 시공 완료 사진"
  },
  {
    "id": "obsidian-case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear",
    "source": "obsidian",
    "case_no": "060",
    "source_note": "data/case-sources/060.md",
    "draft_file": "data/case-sources/060.md",
    "review_required": false,
    "title": "보 관통부 탄소섬유시트 보강 - 하부 휨보강과 U-wrap 전단보강 (CFRP)",
    "location": "",
    "building": "",
    "category": "탄소섬유",
    "date": "",
    "period": "",
    "summary": "설비배관이 관통해 단면이 줄어든 RC 보를 탄소섬유시트(CFRP)로 보강한 사례. 바탕정리·에폭시 프라이머·퍼티 후 하부면 휨보강, 옆면·하부 U-wrap 전단보강 순서로 시공했습니다.",
    "problem": "• 설비배관이 철근콘크리트 보를 관통하면서 보 단면이 줄어든 현장입니다. • 줄어든 단면의 휨·전단 내력을 보강하기 위해 탄소섬유시트(CFRP) 부착공법을 적용했습니다. • 관통부는 휨과 전단이 함께 약해집니다. 옆면(복부)이 줄면 전단내력이, 인장측 단면이 줄면 휨내력이 떨어집니다. • 하부면 시트 = 휨보강. 정모멘트 구간에서는 보 아래쪽이 인장측이므로, 길이 방향 시트가 인장력을 함께 부담합니다. 가장 흔한 파괴 형태는 시트 박리입니다. • U-wrap = 전단보강 + 휨시트 정착. 감싼 시트가 외부 늑근 역할을 합니다. ACI 440.2R은 완전감싸기(4면, ψf=0.95)와 U-wrap·측면부착(ψf=0.85)을 구분하며, 보 위에 슬래브가 있어 4면을 감쌀 수 없으므로 U-wrap을 적용합니다. U-wrap은 하부 시트 끝부분을 붙잡아 박리를 늦추는 역할도 합니다. • 그래서 하부 시트를 먼저 붙이고 그 위를 U-wrap으로 덮는 순서로 시공했습니다.",
    "method": "1. 바탕면 정리 — 그라인딩으로 오염·레이턴스·돌출부를 제거했습니다. 2. 에폭시 프라이머 — 콘크리트 표면의 부착력을 높였습니다. 3. 에폭시 퍼티 — 요철과 단차를 메워 시트 아래 공극이 남지 않게 했습니다. 4. 보 하부면 시트 부착(휨보강) — 보 길이 방향으로 하부면에 탄소섬유시트를 에폭시 레진으로 부착했습니다. 5. 보 옆면·하부면 U-wrap(전단보강) — 보 축 직각 방향으로 옆면과 하부를 U자로 감싸 에폭시 레진으로 부착했습니다.",
    "result": "",
    "sections": [
      {
        "heading": "시공 전 상태",
        "paragraphs": [
          "• 설비배관이 철근콘크리트 보를 관통하면서 보 단면이 줄어든 현장입니다.",
          "• 줄어든 단면의 휨·전단 내력을 보강하기 위해 탄소섬유시트(CFRP) 부착공법을 적용했습니다."
        ]
      },
      {
        "heading": "시공 방법 / 공정",
        "paragraphs": [
          "1. 바탕면 정리 — 그라인딩으로 오염·레이턴스·돌출부를 제거했습니다.",
          "2. 에폭시 프라이머 — 콘크리트 표면의 부착력을 높였습니다.",
          "3. 에폭시 퍼티 — 요철과 단차를 메워 시트 아래 공극이 남지 않게 했습니다.",
          "4. 보 하부면 시트 부착(휨보강) — 보 길이 방향으로 하부면에 탄소섬유시트를 에폭시 레진으로 부착했습니다.",
          "5. 보 옆면·하부면 U-wrap(전단보강) — 보 축 직각 방향으로 옆면과 하부를 U자로 감싸 에폭시 레진으로 부착했습니다."
        ]
      },
      {
        "heading": "문제 / 기술적 판단",
        "paragraphs": [
          "• 관통부는 휨과 전단이 함께 약해집니다. 옆면(복부)이 줄면 전단내력이, 인장측 단면이 줄면 휨내력이 떨어집니다.",
          "• 하부면 시트 = 휨보강. 정모멘트 구간에서는 보 아래쪽이 인장측이므로, 길이 방향 시트가 인장력을 함께 부담합니다. 가장 흔한 파괴 형태는 시트 박리입니다.",
          "• U-wrap = 전단보강 + 휨시트 정착. 감싼 시트가 외부 늑근 역할을 합니다. ACI 440.2R은 완전감싸기(4면, ψf=0.95)와 U-wrap·측면부착(ψf=0.85)을 구분하며, 보 위에 슬래브가 있어 4면을 감쌀 수 없으므로 U-wrap을 적용합니다. U-wrap은 하부 시트 끝부분을 붙잡아 박리를 늦추는 역할도 합니다.",
          "• 그래서 하부 시트를 먼저 붙이고 그 위를 U-wrap으로 덮는 순서로 시공했습니다."
        ]
      },
      {
        "heading": "한계와 확인할 점",
        "paragraphs": [
          "• 탄소섬유시트는 외부 보강이므로 절단된 철근 자체를 되살리지는 못합니다.",
          "• 관통부가 기둥 가까운 지점부라면 보 위쪽이 인장측이 되어 하부 시트의 휨보강 효과는 제한적입니다.",
          "• 보강량은 관통 위치·크기와 철근 손상 여부를 확인한 구조검토로 정해야 합니다. 보 관통 사후 천공 현장이라면 현황 확인부터 상담해 주세요."
        ]
      },
      {
        "heading": "자주 묻는 질문",
        "paragraphs": [
          "• 보에 배관 구멍을 뚫으면 왜 보강해야 하나요? 구멍만큼 단면이 줄어 휨·전단 내력이 떨어지기 때문입니다. 철근이 잘렸다면 영향이 더 큽니다.",
          "• 탄소섬유시트를 보 하부에만 붙이면 되나요? 하부 시트는 휨보강만 담당하고 끝부분이 박리되기 쉽습니다. 전단보강과 박리 방지를 위해 U-wrap을 함께 시공합니다.",
          "• 왜 보 4면을 모두 감싸지 않나요? 보 위에 슬래브가 일체로 붙어 있어 4면을 감쌀 수 없기 때문입니다.",
          "• 탄소섬유 보강으로 구멍 뚫기 전과 같아지나요? 탄소섬유는 외부 보강이라 절단된 철근을 대신하지 못합니다. 필요한 보강량은 구조검토로 정합니다."
        ]
      },
      {
        "heading": "참고자료",
        "paragraphs": [
          "• ACI PRC-440.2-23 (ACI 440.2R-17 대체), Guide for the Design and Construction of Externally Bonded FRP Systems for Strengthening Concrete Structures",
          "• 탄소섬유시트 휨보강보의 U형 밴드 효과, 한국구조물진단유지관리공학회 논문집",
          "• 「탄소섬유시트 보강공법 시공지침」 (당사 보유 시방서)"
        ]
      }
    ],
    "representative_image": "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/before-01.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/before-02.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/before-03.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/before-04.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/before-05.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-01.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-02.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-03.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-04.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-05.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-06.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-07.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-08.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-09.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-10.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-11.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-12.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-13.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-14.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-15.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-16.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-17.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-18.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-19.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-20.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-21.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-22.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-23.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-24.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-25.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/process-26.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/after-01.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/after-02.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/representative.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/after-04.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/after-05.jpg",
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/after-06.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/representative.jpg",
    "after": "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/after-01.jpg",
    "before": "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-060-beam-penetration-carbon-fiber-sheet-flexural-u-wrap-shear/representative.jpg"
    ],
    "representative_alt": "보 관통부 탄소섬유시트 보강 완료 사진"
  },
  {
    "id": "obsidian-case-059-rooftop-elastic-urethane-waterproofing-process",
    "source": "obsidian",
    "case_no": "059",
    "source_note": "data/case-sources/059.md",
    "draft_file": "data/case-sources/059.md",
    "review_required": false,
    "title": "옥상 탄성우레탄 방수 시공과정 - 바탕정리·하도·씰란트·중도",
    "location": "",
    "building": "",
    "category": "누수보수",
    "date": "2026-08",
    "period": "",
    "summary": "옥상 바닥의 구배를 확인하고 바탕을 정리한 뒤 우레탄 하도, 씰란트, 탄성우레탄 중도 순서로 시공한 옥상 방수 사례입니다. 상도는 공정 설명으로 함께 정리했습니다.",
    "problem": "",
    "method": "",
    "result": "",
    "sections": [
      {
        "heading": "현장 개요",
        "paragraphs": [
          "• 옥상방수 의뢰로 작업한 현장입니다. 바탕면의 구배를 확인하고 바탕 청소를 먼저 했습니다."
        ]
      },
      {
        "heading": "시공 과정",
        "paragraphs": [
          "1. 바탕 정리: 스크래퍼나 헤라 등으로 표면을 정리한 뒤 청소했습니다.",
          "2. 줄눈 커팅(필요한 경우): 콘크리트 거동에 따른 균열에 대비해 줄눈을 커팅합니다.",
          "3. 우레탄 하도: 롤러로 도장하며, 콘크리트에 하도가 많이 흡수되면 묽게 희석해 2회 이상 얇게 도장합니다. 이번 현장은 노루표 크린탄1000으로 하도 시공했습니다.",
          "4. 씰란트 작업: 줄눈 커팅부와 균열부를 우레탄 씰란트로 채웁니다.",
          "5. 우레탄 중도: 노루페인트 크린탄 2100을 사용했고, 1차 스크래핑 도장 후 핀홀은 씰란트로 눈매꿈하고 2차 본도장을 하는 방식입니다.",
          "6. 우레탄 상도(공정 설명): 자외선에 의한 중도재 황변을 막기 위해 롤러로 상도를 도장합니다. 이 현장의 상도 시공 사진은 없습니다."
        ]
      },
      {
        "heading": "시공 사진",
        "paragraphs": [
          "• 시공 전 바탕 상태, 하도 시공, 중도 도장 사진을 작업 순서대로 실었습니다."
        ]
      }
    ],
    "representative_image": "assets/images/case-studies/case-059-rooftop-elastic-urethane-waterproofing-process/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-059-rooftop-elastic-urethane-waterproofing-process/before-01.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-059-rooftop-elastic-urethane-waterproofing-process/process-01.jpg",
      "assets/images/case-studies/case-059-rooftop-elastic-urethane-waterproofing-process/process-02.jpg",
      "assets/images/case-studies/case-059-rooftop-elastic-urethane-waterproofing-process/process-03.jpg",
      "assets/images/case-studies/case-059-rooftop-elastic-urethane-waterproofing-process/process-04.jpg",
      "assets/images/case-studies/case-059-rooftop-elastic-urethane-waterproofing-process/process-05.jpg",
      "assets/images/case-studies/case-059-rooftop-elastic-urethane-waterproofing-process/process-06.jpg",
      "assets/images/case-studies/case-059-rooftop-elastic-urethane-waterproofing-process/representative.jpg"
    ],
    "after_images": [],
    "thumbnail": "assets/images/case-studies/case-059-rooftop-elastic-urethane-waterproofing-process/representative.jpg",
    "after": "",
    "before": "assets/images/case-studies/case-059-rooftop-elastic-urethane-waterproofing-process/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-059-rooftop-elastic-urethane-waterproofing-process/representative.jpg"
    ],
    "representative_alt": "옥상 탄성우레탄 방수 중도 시공 사진"
  },
  {
    "id": "obsidian-case-058-bathroom-floor-leak-slab-hole-repair-waterproofing",
    "source": "obsidian",
    "case_no": "058",
    "source_note": "data/case-sources/058.md",
    "draft_file": "data/case-sources/058.md",
    "review_required": false,
    "title": "화장실 바닥 누수 - 슬래브 관통부 보수와 지수 방수",
    "location": "",
    "building": "",
    "category": "누수보수",
    "date": "2026-08",
    "period": "",
    "summary": "겉보기에는 멀쩡한 화장실에서 누수가 발생한 현장. 타일과 몰탈을 철거해 슬래브의 관통 구멍을 확인하고, 접착·고강도 보수몰탈·초급결 지수 처리와 담수시험 후 타일을 시공한 사례입니다.",
    "problem": "",
    "method": "",
    "result": "",
    "sections": [
      {
        "heading": "현장 개요",
        "paragraphs": [
          "• 겉보기에는 문제가 없어 보이는 화장실에서 물이 샌다는 연락을 받고 현장을 방문했습니다."
        ]
      },
      {
        "heading": "누수 부위 확인",
        "paragraphs": [
          "• 아래층에서 보니 단열재와 우레탄폼으로 마감한 흔적이 있었고, 자세히 보면 철근이 보였습니다.",
          "• 드레인 주변을 줄눈부터 커팅해 타일과 몰탈을 철거하고 물을 부어 누수 부위를 확인했습니다.",
          "• 슬래브 콘크리트가 없는 직경 20cm 정도의 관통 구멍이 있었고, 구멍을 보수하지 않은 채 우레탄폼으로 채우고 타일을 시공한 것으로 보였습니다."
        ]
      },
      {
        "heading": "시공 과정",
        "paragraphs": [
          "1. 우레탄폼을 깨끗이 걷어냈습니다.",
          "2. 신구 콘크리트 접착제(본크론)를 도포했습니다.",
          "3. 고강도 보수몰탈(마페이 CD1)로 구멍을 보수했고, 누수 부위는 CD1로 2차 집중 보수했습니다.",
          "4. 초급결 지수제(마페이 CX1)로 방수를 2회 했습니다.",
          "5. 담수시험을 했습니다.",
          "6. 타일을 시공했습니다."
        ]
      }
    ],
    "representative_image": "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/before-01.jpg",
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/before-02.jpg",
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/before-03.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/process-01.jpg",
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/process-02.jpg",
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/process-03.jpg",
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/process-04.jpg",
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/process-05.jpg",
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/process-06.jpg",
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/process-07.jpg",
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/process-08.jpg",
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/process-09.jpg",
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/process-10.jpg",
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/process-11.jpg",
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/process-12.jpg",
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/process-13.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/after-01.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/representative.jpg",
    "after": "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/after-01.jpg",
    "before": "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-058-bathroom-floor-leak-slab-hole-repair-waterproofing/representative.jpg"
    ],
    "representative_alt": "화장실 바닥 누수 보수 후 지수층 양생 사진"
  },
  {
    "id": "obsidian-case-057-townhouse-flat-roof-liquid-rubber-waterproofing",
    "source": "obsidian",
    "case_no": "057",
    "source_note": "data/case-sources/057.md",
    "draft_file": "data/case-sources/057.md",
    "review_required": false,
    "title": "타운하우스 평지붕 옥상누수 - 액체고무방수",
    "location": "",
    "building": "",
    "category": "누수보수",
    "date": "2026-08",
    "period": "",
    "summary": "타운하우스 평지붕 옥상 누수 현장. 드레인 주변 구배와 파라펫·조인트 균열을 정리하고 초급결지수제와 크랙실란트로 보수한 뒤 침투성 액상고무방수와 탄성도막방수로 마감한 사례입니다.",
    "problem": "• 옥상 바닥이 많이 손상되어 있었고, 기존 방수는 우레탄이 아니라 에폭시였습니다. • 기존 드레인은 바닥형이었고, 드레인 주변 구배가 좋지 않아 물이 고였던 흔적이 있었습니다. • 파라펫 안쪽에 균열이 있었고, 균열을 통해 바닥으로 누수가 진행됐을 가능성이 보였습니다. • 바닥 조인트에도 균열이 있었습니다. 신축 시 조인트 방수를 하지 않았던 것으로 추정됩니다.",
    "method": "",
    "result": "",
    "sections": [
      {
        "heading": "현장 개요",
        "paragraphs": [
          "• 타운하우스 평지붕 옥상의 누수로, 물만 새지 않으면 되는 조건의 의뢰였습니다. 우레탄방수는 공사비가 많이 나와 액체고무방수로 진행했습니다."
        ]
      },
      {
        "heading": "시공 전 상태",
        "paragraphs": [
          "• 옥상 바닥이 많이 손상되어 있었고, 기존 방수는 우레탄이 아니라 에폭시였습니다.",
          "• 기존 드레인은 바닥형이었고, 드레인 주변 구배가 좋지 않아 물이 고였던 흔적이 있었습니다.",
          "• 파라펫 안쪽에 균열이 있었고, 균열을 통해 바닥으로 누수가 진행됐을 가능성이 보였습니다.",
          "• 바닥 조인트에도 균열이 있었습니다. 신축 시 조인트 방수를 하지 않았던 것으로 추정됩니다."
        ]
      },
      {
        "heading": "시공 과정",
        "paragraphs": [
          "1. 튀어나온 PVC 파이프를 절단하고 주변을 그라인딩·샌딩해 구배를 맞췄습니다.",
          "2. 드레인 주변은 박막 시공이 가능한 초급결지수제(마페이 CX1)로 보수했습니다. 거주 세대가 있어 철거 진동을 줄이기 위한 선택이며, 하루 만에 처리했습니다.",
          "3. 조인트 균열은 크랙실란트로 처리했습니다.",
          "4. 바탕 습기를 제거해 마른 상태에서 바닥방수를 시작했습니다.",
          "5. 침투성 액상고무방수제를 스프레이와 롤러로 도포했습니다.",
          "6. 마감 품질을 높이기 위해 탄성도막방수제(코타실F)를 시공했습니다."
        ]
      },
      {
        "heading": "시공 사진",
        "paragraphs": [
          "• 시공 전, 시공 중(그라인딩·보수·액상고무 도포), 탄성도막방수 시공 완료 사진을 작업 순서대로 실었습니다."
        ]
      }
    ],
    "representative_image": "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/before-01.jpg",
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/before-02.jpg",
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/before-03.jpg",
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/before-04.jpg",
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/before-05.jpg",
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/before-06.jpg",
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/before-07.jpg",
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/before-08.jpg",
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/before-09.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/process-01.jpg",
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/process-02.jpg",
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/process-03.jpg",
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/process-04.jpg",
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/process-05.jpg",
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/process-06.jpg",
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/process-07.jpg",
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/process-08.jpg",
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/process-09.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/after-01.jpg",
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/representative.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/representative.jpg",
    "after": "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/after-01.jpg",
    "before": "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-057-townhouse-flat-roof-liquid-rubber-waterproofing/representative.jpg"
    ],
    "representative_alt": "타운하우스 옥상 액체고무방수 시공 완료 사진"
  },
  {
    "id": "obsidian-case-056-aluminum-window-frame-leak-mortar-gap-waterproofing",
    "source": "obsidian",
    "case_no": "056",
    "source_note": "data/case-sources/056.md",
    "draft_file": "data/case-sources/056.md",
    "review_required": false,
    "title": "알루미늄 창호 창틀 주변 누수 - 사춤 균열 보수",
    "location": "",
    "building": "",
    "category": "누수보수",
    "date": "2026-08",
    "period": "",
    "summary": "알루미늄 창호의 창호 사춤 균열로 누수가 발생한 현장. 기존 바탕면을 제거하고 사춤면 주변에 초속경 방수제를 투입한 뒤 창틀 주변 도막방수와 코킹으로 마감하며 단계마다 살수 테스트를 한 사례입니다.",
    "problem": "",
    "method": "",
    "result": "",
    "sections": [
      {
        "heading": "현장 개요",
        "paragraphs": [
          "• 알루미늄 창호에서 누수가 발생한 현장입니다.",
          "• 원인은 창호 사춤(창틀 주변 모르타르 채움부)의 균열로 기록되어 있습니다."
        ]
      },
      {
        "heading": "작업 순서",
        "paragraphs": [
          "1. 기존 바탕면을 제거합니다.",
          "2. 바탕면과 사춤면 주변에 초속경 방수제(마페이 CX-1)를 투입합니다.",
          "3. 창틀 주변을 도막방수로 다시 시공합니다.",
          "4. 창틀 주변을 코킹합니다.",
          "• 단계마다 살수 테스트를 한 뒤 다음 단계를 시공했습니다."
        ]
      },
      {
        "heading": "시공 사진",
        "paragraphs": [
          "• 시공 전: 기존 바탕면을 걷어낸 창호 상부 콘크리트 면의 상태입니다.",
          "• 시공 후: 보수한 창호 상부 마감 면입니다."
        ]
      }
    ],
    "representative_image": "assets/images/case-studies/case-056-aluminum-window-frame-leak-mortar-gap-waterproofing/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-056-aluminum-window-frame-leak-mortar-gap-waterproofing/before-01.jpg",
      "assets/images/case-studies/case-056-aluminum-window-frame-leak-mortar-gap-waterproofing/before-02.jpg",
      "assets/images/case-studies/case-056-aluminum-window-frame-leak-mortar-gap-waterproofing/before-03.jpg",
      "assets/images/case-studies/case-056-aluminum-window-frame-leak-mortar-gap-waterproofing/before-04.jpg"
    ],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-056-aluminum-window-frame-leak-mortar-gap-waterproofing/after-01.jpg",
      "assets/images/case-studies/case-056-aluminum-window-frame-leak-mortar-gap-waterproofing/after-02.jpg",
      "assets/images/case-studies/case-056-aluminum-window-frame-leak-mortar-gap-waterproofing/after-03.jpg",
      "assets/images/case-studies/case-056-aluminum-window-frame-leak-mortar-gap-waterproofing/after-04.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-056-aluminum-window-frame-leak-mortar-gap-waterproofing/representative.jpg",
    "after": "assets/images/case-studies/case-056-aluminum-window-frame-leak-mortar-gap-waterproofing/after-01.jpg",
    "before": "assets/images/case-studies/case-056-aluminum-window-frame-leak-mortar-gap-waterproofing/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-056-aluminum-window-frame-leak-mortar-gap-waterproofing/representative.jpg"
    ],
    "representative_alt": "알루미늄 창호 창틀 주변 누수 보수 사진"
  },
  {
    "id": "obsidian-case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing",
    "source": "obsidian",
    "case_no": "055",
    "source_note": "data/case-sources/055.md",
    "draft_file": "data/case-sources/055.md",
    "review_required": false,
    "title": "제주 성읍 구옥 옥상방수 - 연삭·드레인 보강·폴리머시멘트·탄성도막",
    "location": "",
    "building": "",
    "category": "누수보수",
    "date": "2026-06",
    "period": "",
    "summary": "제주 성읍 구옥의 노후 옥상을 연삭, CX-1 드레인 주변 보강, 폴리머시멘트 방수, 탄성도막방수 순서로 시공하고 창틀 하부 균열부에는 우레탄 인젝션을 적용한 사례입니다.",
    "problem": "",
    "method": "",
    "result": "",
    "sections": [
      {
        "heading": "현장 개요",
        "paragraphs": [
          "• 제주 성읍에 위치한 구옥으로, 기존 옥상의 노후화가 진행된 상태였습니다.",
          "• 단순 보수가 아니라 구조물의 상태와 배수 환경까지 고려한 방수 시스템으로 시공했습니다."
        ]
      },
      {
        "heading": "적용한 방수 시스템",
        "paragraphs": [
          "연삭 → CX-1 드레인 주변 보강 → 폴리머시멘트 방수 → 탄성도막방수 순서로 시공했습니다.",
          "1. 바탕 정리(연삭): 약한 콘크리트층, 먼지, 오염물, 들뜬 부분을 제거하기 위해 전체를 연삭했습니다.",
          "2. 배수 개선: 드레인 주변을 연삭해 구배를 잡고 CX-1을 적용해 드레인 주변 취약부를 보강했습니다.",
          "3. 폴리머시멘트 방수층: 프리믹스와 시멘트를 섞은 폴리머시멘트 방수층을 시공했습니다.",
          "4. 탄성도막방수 마감: 최종 마감은 탄성도막방수로 진행했습니다.",
          "5. 창틀 하부 균열부: 우레탄 인젝션을 적용했습니다."
        ]
      },
      {
        "heading": "우레탄 방수를 선택하지 않은 이유",
        "paragraphs": [
          "• 이번 현장은 오래된 구옥이라 노후 콘크리트와 미세균열 가능성, 기존 바탕과의 부착력, 구조물의 움직임, 수분 이동을 함께 검토해 위 시스템을 택했습니다. 우레탄 방수가 나빠서가 아니라 현장 조건에 맞춘 선택입니다."
        ]
      },
      {
        "heading": "시공 사진",
        "paragraphs": [
          "• 대표 사진은 시공 전·후 비교 이미지입니다.",
          "• 연삭, 드레인 주변 보강(시공 전·후), 폴리머방수 단계와 창틀 하부 균열부 인젝션 관련 사진을 작업 순서대로 실었습니다."
        ]
      }
    ],
    "representative_image": "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/before-01.jpg",
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/before-02.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/process-01.jpg",
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/process-02.jpg",
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/process-03.jpg",
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/process-04.jpg",
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/process-05.jpg",
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/process-06.jpg",
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/process-07.jpg",
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/process-08.jpg",
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/process-09.jpg",
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/process-10.jpg",
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/process-11.jpg",
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/process-12.jpg",
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/process-13.jpg",
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/process-14.jpg",
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/process-15.jpg"
    ],
    "after_images": [],
    "thumbnail": "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/representative.jpg",
    "after": "",
    "before": "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-055-old-house-rooftop-polymer-cement-elastic-coating-waterproofing/representative.jpg"
    ],
    "representative_alt": "구옥 옥상방수 시공 전·후 비교 사진",
    "representative_fit": "contain"
  },
  {
    "id": "obsidian-case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing",
    "source": "obsidian",
    "case_no": "054",
    "source_note": "data/case-sources/054.md",
    "draft_file": "data/case-sources/054.md",
    "review_required": false,
    "title": "40년 된 구옥 옥상 누수 - 폐콘 철거 후 우레탄방수",
    "location": "",
    "building": "",
    "category": "누수보수",
    "date": "2026-06",
    "period": "",
    "summary": "준공 40년 된 구옥의 증축 옥상에서 누수 원인이던 폐콘 채움층을 철거하고, 메쉬 보강과 우레탄 하도·실란트·중도·상도로 방수했으며 하부에서는 우레탄 인젝션도 적용한 사례입니다.",
    "problem": "",
    "method": "",
    "result": "",
    "sections": [
      {
        "heading": "현장 개요",
        "paragraphs": [
          "• 준공한 지 40년 된 구옥입니다. 기존 방수층은 거의 없었고, 평지붕을 증축해 옥상 누수가 심했습니다."
        ]
      },
      {
        "heading": "누수 상태와 원인",
        "paragraphs": [
          "• 옥상 바닥을 폐콘으로 채우고 그 위에 미장을 한 뒤 우레탄으로 방수한 상태였습니다.",
          "• 출처를 알 수 없는 물이 계속 떨어졌고, 옥상 바닥을 두드려 확인한 끝에 폐콘으로 채워진 공간에 물이 가득 차 있는 것을 알게 됐습니다. 비가 오지 않는 날에도 그 물이 떨어지고 있었습니다.",
          "• 폐콘을 걷어내자 상당한 양의 폐콘과 물이 내부에 갇혀 있었습니다."
        ]
      },
      {
        "heading": "시공 과정",
        "paragraphs": [
          "• 폐콘을 모두 철거·반출하고 그라인더나 샌딩기로 바탕을 정리했습니다.",
          "• 누수가 심한 조인트 부위에 집중했고, 구배가 나오지 않는 곳은 구배를 잡았습니다.",
          "• 조인트 부분은 메쉬를 감았고, 우레탄만으로 감당이 안 되는 곳은 습식으로 보강했습니다.",
          "• 메쉬 양생 후 우레탄 하도와 조인트 실란트 처리를 했고, 우레탄 실란트는 모든 코너에 적용했습니다.",
          "• 실란트 처리 후 우레탄 중도와 상도 작업을 했습니다.",
          "• 하부에서는 우레탄 인젝션도 적용했습니다(이 공정의 사진은 없습니다)."
        ]
      },
      {
        "heading": "참고",
        "paragraphs": [
          "• 부분적인 방수이며, 표면 상태에 따라 표면강화가 필요한 현장도 있습니다."
        ]
      }
    ],
    "representative_image": "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/before-01.jpg",
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/before-02.jpg",
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/before-03.jpg",
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/before-04.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/process-01.jpg",
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/process-02.jpg",
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/process-03.jpg",
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/process-04.jpg",
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/process-05.jpg",
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/process-06.jpg",
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/process-07.jpg",
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/process-08.jpg",
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/process-09.jpg",
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/process-10.jpg",
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/process-11.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/representative.jpg",
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/after-02.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/representative.jpg",
    "after": "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/representative.jpg",
    "before": "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-054-old-house-rooftop-waste-concrete-removal-urethane-waterproofing/representative.jpg"
    ],
    "representative_alt": "구옥 옥상 폐콘 철거 후 우레탄방수 시공 사진"
  },
  {
    "id": "obsidian-case-053-exterior-wall-diagonal-crack-leak-urethane-injection",
    "source": "obsidian",
    "case_no": "053",
    "source_note": "data/case-sources/053.md",
    "draft_file": "data/case-sources/053.md",
    "review_required": false,
    "title": "외벽 사인장균열 누수 - 우레탄 인젝션과 균열·박락 마감 보수",
    "location": "",
    "building": "",
    "category": "인젝션",
    "date": "2025-11",
    "period": "",
    "summary": "노출콘크리트 외벽 개구부 하부의 사인장균열(사선균열)을 따라 누수가 진행된 현장. 우레탄 인젝션으로 관통 균열을 충진하고, 인젝션 패커 제거 후 균열·박락 부위를 크랙실란트와 보수몰탈로 마감 보수한 사례입니다.",
    "problem": "",
    "method": "",
    "result": "",
    "sections": [
      {
        "heading": "현장 개요",
        "paragraphs": [
          "• 제주 노출콘크리트 외벽의 개구부(창호) 하부 균열을 보수한 현장입니다.",
          "• 외벽 누수는 창호 주변과 개구부 하부에서 많이 발생하고, 개구부 누수는 대부분 사인장균열 또는 창틀 사춤 부위에서 생깁니다."
        ]
      },
      {
        "heading": "누수 부위와 상태",
        "paragraphs": [
          "• 개구부 하부의 사인장균열(사선균열)을 통해 누수가 진행되는 것을 확인했습니다.",
          "• 외벽에는 콘크리트 박락(떨어져 나간) 부위도 있었습니다."
        ]
      },
      {
        "heading": "적용한 공법 — 우레탄 인젝션",
        "paragraphs": [
          "• 사인장균열을 통해 관통된 균열을 우레탄 인젝션으로 보수했습니다.",
          "• 인젝션 작업 중 외부로 우레탄이 발포되며 균열 부위를 충진합니다.",
          "• 충분히 발포가 진행된 뒤 우레탄을 제거하고, 콘크리트 탈락 부위를 보수합니다."
        ]
      },
      {
        "heading": "마감 보수",
        "paragraphs": [
          "• 내부: 인젝션 시공이 끝난 뒤 인젝션 패커를 제거하고 균열 부위를 크랙실란트(테라코 테라크랙씰)로 보수합니다.",
          "• 외부: 박락 부위의 상태에 따라 크랙실란트(크랙실5000) 또는 고강도보수몰탈(마페이 CD1)로 보수한 뒤 콘채(노출콘크리트 면보수재)로 마감 보수합니다."
        ]
      },
      {
        "heading": "시공 사진",
        "paragraphs": [
          "• 시공 전: 실내 균열부와 외벽 박락 부위 사진입니다.",
          "• 시공 중: 균열에 인젝션 패커를 설치한 모습과, 인젝션 중 외부로 우레탄이 발포된 모습입니다.",
          "• 시공 후: 외벽 박락 부위와 실내 균열부의 보수 후 사진입니다."
        ]
      }
    ],
    "representative_image": "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/before-01.png",
      "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/before-02.png",
      "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/before-03.png",
      "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/before-04.png",
      "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/before-05.png",
      "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/before-06.png"
    ],
    "process_images": [
      "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/process-01.png",
      "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/representative.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/after-01.png",
      "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/after-02.png",
      "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/after-03.png",
      "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/after-04.png",
      "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/after-05.png",
      "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/after-06.png"
    ],
    "thumbnail": "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/representative.jpg",
    "after": "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/after-01.png",
    "before": "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/before-01.png",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-053-exterior-wall-diagonal-crack-leak-urethane-injection/representative.jpg"
    ],
    "representative_alt": "외벽 사인장균열 우레탄 인젝션 시공 사진"
  },
  {
    "id": "obsidian-case-052-steel-frame-window-leak-rust-silicone-repair",
    "source": "obsidian",
    "case_no": "052",
    "source_note": "data/case-sources/052.md",
    "draft_file": "data/case-sources/052.md",
    "review_required": false,
    "title": "철골조 창호 누수 보수 - 녹 부위 샌딩·방청·실리콘 재시공",
    "location": "",
    "building": "",
    "category": "누수보수",
    "date": "2026-11",
    "period": "",
    "summary": "철골조에 설치한 창호에서 누수가 발생한 현장. 철골 녹이 팽창하며 실리콘이 파열된 부위의 녹을 샌딩하고 방청 처리한 뒤 실리콘을 다시 시공한 창호 누수보수 사례입니다.",
    "problem": "",
    "method": "",
    "result": "",
    "sections": [
      {
        "heading": "현장 개요",
        "paragraphs": [
          "• 철골조 건물에 설치한 창호에서 누수가 발생한 현장입니다.",
          "• 이 사례는 철골 프레임과 창호가 만나는 부위의 실리콘 마감을 보수한 누수보수 사례이며, 우레탄·에폭시 인젝션 공법을 적용한 사례가 아닙니다."
        ]
      },
      {
        "heading": "누수 상태와 원인",
        "paragraphs": [
          "• 철골조에서 녹이 발생한 뒤 팽창했고, 그 압력으로 창호 둘레의 실리콘이 파열되어 누수가 생긴 것으로 기록되어 있습니다.",
          "• 시공 전 사진에서는 철골 프레임 표면의 녹과 실리콘 마감이 끊기고 벌어진 틈을 확인할 수 있습니다."
        ]
      },
      {
        "heading": "보수 방법",
        "paragraphs": [
          "• 철골조 녹 발생 부위를 샌딩하여 녹을 제거합니다.",
          "• 녹을 제거한 부위에 방청 처리를 합니다.",
          "• 파열된 실리콘을 걷어내고 실리콘을 다시 시공합니다."
        ]
      },
      {
        "heading": "시공 후 상태",
        "paragraphs": [
          "• 시공 후 사진에서는 방청 처리한 철골 면과 새로 시공한 실리콘 마감선을 확인할 수 있습니다.",
          "• 시공 후 누수 차단 여부와 경과 기간은 확인된 기록이 없어 적지 않았습니다."
        ]
      }
    ],
    "representative_image": "assets/images/case-studies/case-052-steel-frame-window-leak-rust-silicone-repair/representative.png",
    "before_images": [
      "assets/images/case-studies/case-052-steel-frame-window-leak-rust-silicone-repair/before-01.jpg",
      "assets/images/case-studies/case-052-steel-frame-window-leak-rust-silicone-repair/before-02.jpg"
    ],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-052-steel-frame-window-leak-rust-silicone-repair/after-01.jpg",
      "assets/images/case-studies/case-052-steel-frame-window-leak-rust-silicone-repair/after-02.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-052-steel-frame-window-leak-rust-silicone-repair/representative.png",
    "after": "assets/images/case-studies/case-052-steel-frame-window-leak-rust-silicone-repair/after-01.jpg",
    "before": "assets/images/case-studies/case-052-steel-frame-window-leak-rust-silicone-repair/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-052-steel-frame-window-leak-rust-silicone-repair/representative.png"
    ],
    "representative_alt": "철골조 창호 누수 보수 시공 전·후 비교 사진",
    "representative_fit": "contain",
    "representative_hd": "assets/images/case-studies/case-052-steel-frame-window-leak-rust-silicone-repair/representative-hd.jpg"
  },
  {
    "id": "obsidian-case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern",
    "source": "obsidian",
    "case_no": "051",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 051.md",
    "draft_file": "data/case-sources/051.md",
    "review_required": false,
    "title": "성수동 의류매장 인테리어 피처월 No.2 - Vintage Feature Wall",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "2026-10",
    "period": "",
    "summary": "성수동 의류매장 피처월 구간에서 이전 마감재가 뜯겨 나간 얼룩진 콘크리트 벽체와 기둥을 노출콘크리트 면보수재 콘채로 정리하고, 에이징 패턴과 코팅 마감으로 빈티지 노출콘크리트 분위기를 만든 사례. 시공 전 8장·시공 후 7장의 현장 사진.",
    "problem": "• 이전 마감재(보드·미장·석재 흔적)가 불규칙하게 뜯겨 나가 바탕면이 얼룩지고 파손되어 있었습니다. • 벽체 일부에는 가로 줄눈 형태의 요철 패턴이 남아 있었습니다.",
    "method": "",
    "result": "",
    "sections": [
      {
        "heading": "시공 대상 및 작업 개요",
        "paragraphs": [
          "• 성수동 의류매장 인테리어의 피처월 구간으로, 기존 콘크리트 벽체와 기둥 면을 정리해 빈티지 노출콘크리트 분위기로 마감한 사례입니다.",
          "• 작업은 매장 피처월 콘크리트 벽체 면정리 및 빈티지 질감 마감입니다."
        ]
      },
      {
        "heading": "시공 전 상태",
        "paragraphs": [
          "• 이전 마감재(보드·미장·석재 흔적)가 불규칙하게 뜯겨 나가 바탕면이 얼룩지고 파손되어 있었습니다.",
          "• 벽체 일부에는 가로 줄눈 형태의 요철 패턴이 남아 있었습니다."
        ]
      },
      {
        "heading": "주요 작업 내용",
        "paragraphs": [
          "• 잔존 마감재 및 들뜬 부위 제거, 파손 부위 면정리",
          "• 노출콘크리트 면보수재 \"콘채\"로 벽체 균열·단차·요철 보정 및 면 조성",
          "• 빈티지 느낌을 위한 에이징 패턴 연출",
          "• 코팅 마감으로 표면 보호 및 톤 완성",
          "• 인접 마감부는 비닐·테이프 보양 후 작업"
        ]
      },
      {
        "heading": "시공 방향",
        "paragraphs": [
          "• 바탕 상태가 서로 다른 면을 하나의 콘크리트 벽처럼 보이도록 정리하면서, 에이징 패턴이 자연스럽게 드러나는 빈티지 질감을 만드는 데 중점을 두었습니다."
        ]
      }
    ],
    "representative_image": "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/before-01.jpg",
      "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/before-02.jpg",
      "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/before-03.jpg",
      "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/before-04.jpg",
      "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/before-05.jpg",
      "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/before-06.jpg",
      "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/before-07.jpg",
      "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/before-08.jpg"
    ],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/representative.jpg",
      "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/after-02.jpg",
      "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/after-03.jpg",
      "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/after-04.jpg",
      "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/after-05.jpg",
      "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/after-06.jpg",
      "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/after-07.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/representative.jpg",
    "after": "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/representative.jpg",
    "before": "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-051-seongsu-clothing-store-feature-wall-no2-aging-pattern/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-050-stair-vintage-exposed-concrete-conchae-putty",
    "source": "obsidian",
    "case_no": "050",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 050.md",
    "draft_file": "data/case-sources/050.md",
    "review_required": false,
    "title": "계단의 빈티지느낌의 노출콘크리트",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "2026-10",
    "period": "",
    "summary": "기존 콘크리트 계단의 불균일한 표면과 파손 부위를 면정리하고, 계단 측면·하부를 노출콘크리트 면보수재 콘채와 콘채 퍼티로 보정해 빈티지 콘크리트 질감으로 마감한 사례. 시공 전 6장·시공 후 7장의 현장 사진과 전후 비교 이미지.",
    "problem": "",
    "method": "",
    "result": "",
    "sections": [
      {
        "heading": "시공 대상 및 작업 개요",
        "paragraphs": [
          "• 작업은 콘크리트 계단 면정리 및 빈티지 질감 마감입니다.",
          "• 기존 콘크리트 계단의 불균일한 표면과 파손 부위를 정리하고, 계단 측면 및 하부의 면을 보수한 시공 사례입니다."
        ]
      },
      {
        "heading": "주요 작업 내용",
        "paragraphs": [
          "• 콘크리트 계단 파손 부위 및 표면 면정리",
          "• 노출콘크리트 면보수재 \"콘채\"를 이용한 보수 및 면 조성",
          "• 계단 측면·하부 단차 및 요철 보정",
          "• 콘채 퍼티 작업을 통한 표면 질감 조정",
          "• 기존 구조물과 조화되는 빈티지 콘크리트 질감 마감"
        ]
      },
      {
        "heading": "시공 방향",
        "paragraphs": [
          "• 계단의 구조적 형태와 선을 살리면서 자연스러운 콘크리트 질감과 마감의 연속성을 확보하는 데 중점을 두었습니다."
        ]
      }
    ],
    "representative_image": "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/before-01.jpg",
      "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/before-02.jpg",
      "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/before-03.jpg",
      "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/before-04.jpg",
      "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/before-05.jpg",
      "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/before-06.jpg"
    ],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/after-01.jpg",
      "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/after-02.jpg",
      "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/after-03.jpg",
      "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/after-04.jpg",
      "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/after-05.jpg",
      "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/after-06.jpg",
      "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/after-07.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/representative.jpg",
    "after": "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/after-01.jpg",
    "before": "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/representative.jpg"
    ],
    "representative_alt": "콘크리트 계단 빈티지 노출콘크리트 면정리 시공 전·후 비교 사진",
    "representative_fit": "contain",
    "representative_hd": "assets/images/case-studies/case-050-stair-vintage-exposed-concrete-conchae-putty/representative-hd.jpg"
  },
  {
    "id": "obsidian-case-049-seongsu-clothing-store-feature-wall-no1-opening-conchae",
    "source": "obsidian",
    "case_no": "049",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 049.md",
    "draft_file": "data/case-sources/049.md",
    "review_required": false,
    "title": "성수동 의류매장 인테리어 피처월 No.1 - Vintage Feature Wall",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "2026-10",
    "period": "",
    "summary": "성수동 의류매장 인테리어 피처월의 콘크리트 개구부 주변 파손 부위와 불균일한 표면을 노출콘크리트 면보수재 콘채로 면정리하고 기존 콘크리트와 이어지는 질감으로 복원한 사례. 시공 전 3장·시공 후 3장의 현장 사진.",
    "problem": "",
    "method": "",
    "result": "",
    "sections": [
      {
        "heading": "시공 대상 및 작업 개요",
        "paragraphs": [
          "• 성수동 의류매장 인테리어 피처월(Vintage Feature Wall) No.1 현장입니다. (원본 제목)",
          "• 작업은 콘크리트 개구부 면정리 및 질감 복원입니다.",
          "• 콘크리트 개구부 주변의 파손 부위와 불균일한 표면을 보수한 사례입니다.",
          "• 개구부 상부와 측면의 거친 단면을 정리하고, 기존 콘크리트 표면과 조화를 이루도록 면처리 및 질감 복원 작업을 진행했습니다."
        ]
      },
      {
        "heading": "시공 포인트",
        "paragraphs": [
          "• 개구부 모서리 및 파손 부위 면정리",
          "• 노출콘크리트 면보수재 \"콘채\"를 이용한 보수 및 면 조성",
          "• 표면 요철 보정과 단차 최소화",
          "• 기존 콘크리트와의 질감 연속성 확보"
        ]
      },
      {
        "heading": "시공 방향",
        "paragraphs": [
          "• 단순히 표면을 매끄럽게 만드는 것이 아니라, 기존 콘크리트의 자연스러운 질감을 유지하는 데 중점을 두었습니다."
        ]
      }
    ],
    "representative_image": "assets/images/case-studies/case-049-seongsu-clothing-store-feature-wall-no1-opening-conchae/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-049-seongsu-clothing-store-feature-wall-no1-opening-conchae/before-01.jpg",
      "assets/images/case-studies/case-049-seongsu-clothing-store-feature-wall-no1-opening-conchae/before-02.jpg",
      "assets/images/case-studies/case-049-seongsu-clothing-store-feature-wall-no1-opening-conchae/before-03.jpg"
    ],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-049-seongsu-clothing-store-feature-wall-no1-opening-conchae/representative.jpg",
      "assets/images/case-studies/case-049-seongsu-clothing-store-feature-wall-no1-opening-conchae/after-02.jpg",
      "assets/images/case-studies/case-049-seongsu-clothing-store-feature-wall-no1-opening-conchae/after-03.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-049-seongsu-clothing-store-feature-wall-no1-opening-conchae/representative.jpg",
    "after": "assets/images/case-studies/case-049-seongsu-clothing-store-feature-wall-no1-opening-conchae/representative.jpg",
    "before": "assets/images/case-studies/case-049-seongsu-clothing-store-feature-wall-no1-opening-conchae/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-049-seongsu-clothing-store-feature-wall-no1-opening-conchae/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-047-stairwell-floor-joint-exposed-concrete-repair",
    "source": "obsidian",
    "case_no": "047",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 047.md",
    "draft_file": "data/case-sources/047.md",
    "review_required": false,
    "title": "계단실 층간조인트의 노출콘크리트 면보수",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "계단실 벽체의 층간조인트를 따라 남은 불규칙한 경계선과 흘러내린 자국을 노출콘크리트 면보수로 정리한 사례. 시공 전 9장·시공 후 7장의 현장 사진으로 전후 상태를 비교할 수 있다.",
    "problem": "",
    "method": "",
    "result": "",
    "sections": [
      {
        "heading": "시공 대상 및 현장 조건",
        "paragraphs": [
          "• 대상은 계단실 벽체의 노출콘크리트 면이며, 그중 위아래 벽체가 이어지는 층간조인트 부위입니다. (원본 제목)",
          "• 사진으로 확인되는 현장은 계단과 계단참이 함께 보이는 실내 계단실입니다. 벽체에는 격자형 거푸집 판 줄눈과 타이 자리가 남아 있습니다.",
          "• 시공 전 사진에는 목재 자재, 전기 박스, 인입 배선이 보여 내부 마감 전 단계의 현장으로 보입니다.",
          "• 현장 위치, 건물 용도, 보수 면적은 원본에 기록되어 있지 않습니다."
        ]
      },
      {
        "heading": "시공 전 노출콘크리트 상태",
        "paragraphs": [
          "• 벽체를 가로지르는 층간조인트 경계선이 곧지 않고 들쭉날쭉합니다. 일부 구간은 경계를 따라 표면이 떨어져 나가 홈처럼 패여 있습니다. (시공 전 1·2·4)",
          "• 조인트 바로 아래로 회색 자국이 세로로 길게 흘러내린 흔적이 여러 벽면에 반복됩니다. (시공 전 1·2·3·8) 한 벽면은 흰색 흘러내림 자국이 넓게 퍼져 있습니다. (시공 전 6)",
          "• 조인트 주변으로 표면이 거칠고 구멍이 많은 부위가 있고 (시공 전 4·7), 누런 얼룩도 보입니다. (시공 전 7)",
          "• 벽체 위쪽 모서리에는 표면이 넓게 거친 요철 상태로 드러난 부위가 있습니다. (시공 전 9) 이 부위의 원인과 처리 방법은 원본에 기록되어 있지 않습니다.",
          "• 판 줄눈 주변의 작은 기포 구멍, 가로로 그어진 검은 선 자국도 함께 보입니다. (시공 전 3·8)",
          "• 구분: 위 항목은 모두 표면에서 보이는 미관상의 결함입니다. 조인트를 통한 누수, 조인트를 관통하는 균열, 이음부의 들뜸 같은 구조·방수 측면의 상태는 사진과 원본으로 확인할 수 없습니다."
        ]
      },
      {
        "heading": "보수 작업 내용",
        "paragraphs": [
          "• 이 사례의 작업은 원본에 '노출콘크리트 면보수'로 기록되어 있습니다.",
          "• 사용 자재, 배합, 공정 순서, 작업 기간은 원본에 남아 있지 않아 이 페이지에 적지 않습니다. 시공 중 사진도 없습니다.",
          "• 시공 전·후 사진을 비교하면, 조인트 경계선과 흘러내림 자국이 있던 벽면이 정리되었고 거푸집 판 줄눈은 지우지 않고 남겨 두었습니다."
        ]
      },
      {
        "heading": "시공 후 마감 상태",
        "paragraphs": [
          "• 층간조인트의 불규칙한 경계선과 그 아래 흘러내림 자국이 보이지 않습니다. (시공 후 1~7)",
          "• 벽면 전체가 밝은 회색 톤으로 고르게 정리되어, 시공 전의 얼룩과 변색 구간이 드러나지 않습니다.",
          "• 거푸집 판 줄눈과 작은 기포 자국 같은 노출콘크리트 표면 요소는 남아 있습니다. (시공 후 1·3·4·5)",
          "• 콘센트 박스 등 설비 개구부는 그대로 남아 있습니다. (시공 후 1·2·3·5·6·7)",
          "• 시공 후 사진은 작업등 조명 아래에서 찍어 실제 색감과 차이가 있을 수 있으며, 전·후 사진을 같은 위치끼리 일대일로 맞춰 찍지는 않았습니다."
        ]
      },
      {
        "heading": "기술적 고려사항",
        "paragraphs": [
          "• 이 절은 층간조인트 보수에 관한 일반적인 기술 설명이며, 이 현장의 작업 기록이 아닙니다.",
          "• 층간조인트는 아래 벽체를 타설한 뒤 위 벽체를 이어 타설하는 경계(시공 이음)입니다. 거푸집 이음부 틈으로 시멘트 페이스트가 새어 나와 아래 벽면을 따라 흘러내리거나, 경계선이 고르지 않게 남기 쉬운 부위입니다.",
          "• 경계선 불규칙, 흘러내림 자국, 얼룩, 표면 결손은 미관 문제로 면보수로 표면을 정리하는 대상입니다. 반면 누수, 관통 균열, 이음부 들뜸 같은 구조·방수 문제는 표면 마감만으로 해결되지 않으므로, 이런 증상이 있으면 원인 처리를 먼저 검토한 뒤 면보수를 하는 것이 일반적인 순서입니다.",
          "• 노출콘크리트 면보수에서는 보수한 자리가 주변 면과 따로 보이지 않도록 색조와 질감을 맞추고, 거푸집 판 줄눈처럼 원래 표면 요소를 살릴지 함께 판단합니다."
        ]
      }
    ],
    "representative_image": "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/representative.png",
    "before_images": [
      "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/before-01.jpg",
      "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/before-02.jpg",
      "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/before-03.jpg",
      "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/before-04.jpg",
      "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/before-05.jpg",
      "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/before-06.jpg",
      "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/before-07.jpg",
      "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/before-08.jpg",
      "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/before-09.jpg"
    ],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/after-01.jpg",
      "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/after-02.jpg",
      "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/after-03.jpg",
      "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/after-04.jpg",
      "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/after-05.jpg",
      "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/after-06.jpg",
      "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/after-07.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/representative.png",
    "after": "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/after-01.jpg",
    "before": "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/representative.png"
    ],
    "representative_alt": "계단실 층간조인트 노출콘크리트 면보수 시공 전·후 비교 사진",
    "representative_fit": "contain",
    "representative_hd": "assets/images/case-studies/case-047-stairwell-floor-joint-exposed-concrete-repair/representative-hd.jpg"
  },
  {
    "id": "obsidian-case-045-songpa-restaurant-industrial-conchae-vintage-wall",
    "source": "obsidian",
    "case_no": "045",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 045.md",
    "draft_file": "Wiki/홈페이지/발행대기/songpa-restaurant-industrial-conchae-vintage-wall.md",
    "review_required": false,
    "title": "송파 오픈예정 식당 인더스트리얼 콘채 빈티지 벽체 시공",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "송파 지역 식당 오픈 준비 현장에서 이질재료 벽체를 올퍼티·다단계 콘채뿜칠로 인더스트리얼 빈티지 벽체로 완성한 사례. 자재·공구 목록과 9단계 공정을 상세 기록.",
    "problem": "• 오래된 마감재와 사용 흔적이 남아 있는 벽체 (인더스트리얼 스타일 표현에는 유리한 조건으로 평가) • 이질감 있는 기둥 — 미장+페인트가 혼재된 상태 • 건축주는 노출콘크리트 특유의 질감과 빈티지한 인더스트리얼 분위기를 요청 • 노출콘크리트 특유의 질감과 시간의 흔적을 살려 거칠면서도 세련된 공간을 연출하는 것을 목표로 인더스트리얼 컨셉 설정 • 이질재료(미장+페인트) 부위는 전체 퍼티로 처리하기로 판단 — 진행하다 보니 \"거의 올퍼티 수준\"까지 확대됨 • 바탕면 정리 후 라이트그레이로 전체 뿜칠할지 여부는 현장 상황에 맞게 판단해야 한다는 원칙 언급",
    "method": "1. 현장미팅 — 제주에서 서울로 이동해 현장미팅 및 건축주 의도 파악 2. 자재·공구·연장 준비 — 프라이머, 콘채 미들그레이, 콘채 라이트그레이, 코팅제, 커버링, 마스킹, 콤프레샤, 고대와 고대판, 헤라, 전기선, 그라인더, 샌딩기 등 3. 바탕면 정리 — 청소, 튀어나온 못 제거, 들뜬 부위 스크래핑, 기본 그라인딩, 커버링 작업 4. 균열보수와 퍼티 — 이질재료 부분은 올퍼티, 단차·파손·오염 부위는 콘채퍼티 작업 5. 퍼티&콘채뿜칠 — 미들그레이 퍼티로 뼈대를 잡고 미들그레이 콘채 1차 뿜칠, 보수부위 단차부는 샌딩 (주방쪽은 타일 시공 예정이라 제외) 6. 샌딩 후 2차 부분퍼티와 샌딩 — 1차 시공 후 불편한 부분을 다시 샌딩·퍼티로 반복 보완 7. 2차 샌딩, 퍼티부분 커버 — 1차 뿜칠 후 눈에 띄는 불편한 면을 재차 샌딩·부분퍼티 (퍼티 후 반드시 샌딩 필요하다는 원칙 언급) 8. 2차·3차 콘채뿜칠 — 1·2차는 미들그레이로 전체 바탕 형성 후, 3차는 라이트그레이로 전체 뿜칠 (패턴 작업을 위해서는 라이트그레이가 적절하다는 판단) 9. 패턴과 채도를 낮추는 과정",
    "result": "• 인더스트리얼 컨셉의 빈티지 노출콘크리트 벽체로 완성 • 기존 이질감 있던 기둥(미장+페인트)이 콘채 시공을 통해 빈티지한 느낌으로 통일됨 • 원문 코멘트: \"콘크리트는 차가운 재료처럼 보이지만, 그 안에는 시간과 공간의 이야기가 담겨 있습니다\"",
    "representative_image": "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/representative.png",
    "before_images": [
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/before-01.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/before-02.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/before-03.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/before-04.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/before-05.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/before-06.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/process-01.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/process-02.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/process-03.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/process-04.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/process-05.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/process-06.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/process-07.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/process-08.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/process-09.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/after-01.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/after-02.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/after-03.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/after-04.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/after-05.jpg",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/after-06.png",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/after-07.png",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/after-08.png",
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/after-09.png"
    ],
    "thumbnail": "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/representative.png",
    "after": "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/after-01.jpg",
    "before": "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-045-songpa-restaurant-industrial-conchae-vintage-wall/representative.png"
    ]
  },
  {
    "id": "obsidian-case-044-jeju-stain-efflorescence-exposed-concrete-repair",
    "source": "obsidian",
    "case_no": "044",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 044.md",
    "draft_file": "Wiki/홈페이지/발행대기/jeju-stain-efflorescence-exposed-concrete-repair.md",
    "review_required": false,
    "title": "제주 오염·백화 노출콘크리트 면보수 (콘채 라이트그레이2:아이보리1)",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "제주 지역 기후로 오염과 백화가 누적된 노출콘크리트 면을 콘채(라이트그레이2:아이보리1 배합)로 복원한 면보수 사례. 시공 영상 포함.",
    "problem": "• 오염과 얼룩이 전체적으로 퍼져 있는 상태 • 부분적인 색상 차이와 면 불균형 • 노출콘크리트는 표면 자체가 디자인 요소가 되므로 작은 오염이나 색상 편차만으로도 공간 분위기가 크게 달라질 수 있다는 판단 • 일반 도장처럼 덮어 가리는 방식이 아니라 기존 면의 특성을 살리면서 자연스럽게 연결하는 방향으로 접근 • 시공 전 상태를 충분히 분석한 후 작업 방향을 결정",
    "method": "[시공기록 — 원문 기록] 1. 바탕면 정리 2. 균열보수 및 열화부위 보수 3. 콘채 시공 (현장에 따라 배합비율이 다르며, 이번 현장은 라이트그레이 2 : 아이보리 1로 시공) 4. 방수코팅제 시공 바탕 정리 단계에서는 표면 상태 확인, 오염 부위와 접착 상태 점검, 기존 면과의 질감 연결을 고려하며 진행. 콘채 작업 단계에서는 면의 균일감과 질감 표현, 빛 반사까지 고려하며 세밀하게 조정.",
    "result": "• 기존 구조물과 자연스럽게 어우러지는 면 정리로 마감 • 노출콘크리트 본연의 느낌을 유지하면서 전체적인 균형감과 안정감 회복 • 원문 코멘트: \"노출콘크리트는 얼마나 자연스럽게 면이 정리되었는지가 완성도를 결정합니다\"",
    "representative_image": "assets/images/case-studies/case-044-jeju-stain-efflorescence-exposed-concrete-repair/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-044-jeju-stain-efflorescence-exposed-concrete-repair/before-01.jpg",
      "assets/images/case-studies/case-044-jeju-stain-efflorescence-exposed-concrete-repair/before-02.jpg",
      "assets/images/case-studies/case-044-jeju-stain-efflorescence-exposed-concrete-repair/before-03.jpg"
    ],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-044-jeju-stain-efflorescence-exposed-concrete-repair/after-01.jpg",
      "assets/images/case-studies/case-044-jeju-stain-efflorescence-exposed-concrete-repair/after-02.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-044-jeju-stain-efflorescence-exposed-concrete-repair/representative.jpg",
    "after": "assets/images/case-studies/case-044-jeju-stain-efflorescence-exposed-concrete-repair/after-01.jpg",
    "before": "assets/images/case-studies/case-044-jeju-stain-efflorescence-exposed-concrete-repair/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-044-jeju-stain-efflorescence-exposed-concrete-repair/representative.jpg",
      "assets/images/case-studies/case-044-jeju-stain-efflorescence-exposed-concrete-repair/representative-02.jpg"
    ]
  },
  {
    "id": "obsidian-case-043-warm-gray-tone-conchae-jeju-house-finish",
    "source": "obsidian",
    "case_no": "043",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 043.md",
    "draft_file": "Wiki/홈페이지/발행대기/warm-gray-tone-conchae-jeju-house-finish.md",
    "review_required": true,
    "title": "제주 주택 웜그레이톤 콘채 노출콘크리트 마감 (아이보리·라이트그레이 1:1 배합)",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "제주 주택 현장에서 콘채 아이보리와 라이트그레이를 1:1 비율로 배합해 부드럽고 고급스러운 웜그레이톤 노출콘크리트를 구현한 사례.",
    "problem": "원문에 명시되지 않음 (기존 벽체 상태, 하자 여부 등에 대한 서술 없이 완성 사진 위주로 구성됨) • 제주 특유의 자연광과 주변 풍경을 고려해 너무 차갑지 않으면서도 묵직한 콘크리트 감성을 살리는 방향으로 색상 판단 • 아이보리와 라이트그레이를 조합하면 과하게 노랗지 않고 은은한 웜그레이톤으로 정리된다는 경험적 판단",
    "method": "• 콘채 아이보리 + 라이트그레이를 1:1로 배합 • 면의 균일성과 자연스러운 색 흐름에 집중해 시공 • 햇빛의 방향, 수분 상태, 건조 타이밍에 따라 색감이 달라지므로 이를 고려해 작업 (구체적 시공 단계, 바탕 정리, 뿜칠/미장 방식 등 세부 공정은 원문에 명시되지 않음 — 색상 배합 컨셉 소개 위주)",
    "result": "• 콘크리트 특유의 거친 질감은 유지하면서도 전체적인 인상이 부드럽고 따뜻하게 표현됨 • 원문 코멘트: \"완공이 가까워질수록 건물의 매스감과 웜그레이 특유의 분위기가 더욱 살아나고 있습니다\", \"제주의 하늘과도 잘 어울리는 고급스러운 노출콘크리트 주택 현장\"",
    "representative_image": "assets/images/case-studies/case-043-warm-gray-tone-conchae-jeju-house-finish/representative.png",
    "before_images": [],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-043-warm-gray-tone-conchae-jeju-house-finish/after-01.png",
      "assets/images/case-studies/case-043-warm-gray-tone-conchae-jeju-house-finish/after-02.png",
      "assets/images/case-studies/case-043-warm-gray-tone-conchae-jeju-house-finish/after-03.png",
      "assets/images/case-studies/case-043-warm-gray-tone-conchae-jeju-house-finish/after-04.png",
      "assets/images/case-studies/case-043-warm-gray-tone-conchae-jeju-house-finish/after-05.png"
    ],
    "thumbnail": "assets/images/case-studies/case-043-warm-gray-tone-conchae-jeju-house-finish/representative.png",
    "after": "assets/images/case-studies/case-043-warm-gray-tone-conchae-jeju-house-finish/after-01.png",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-043-warm-gray-tone-conchae-jeju-house-finish/representative.png"
    ]
  },
  {
    "id": "obsidian-case-042-floor-joint-exposed-concrete-repair-color-matching",
    "source": "obsidian",
    "case_no": "042",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 042.md",
    "draft_file": "Wiki/홈페이지/발행대기/floor-joint-exposed-concrete-repair-color-matching.md",
    "review_required": false,
    "title": "층조인트 노출콘크리트 면보수 및 컬러 조색 (시공영상 포함)",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "층조인트를 갈아낸 면과 표면 불량부를 컬러 조색과 질감 맞춤 작업으로 자연스럽게 정리한 노출콘크리트 벽체 보수 사례. 시공 영상 링크 포함.",
    "problem": "• 층조인트를 갈아낸 면 — 보수 필요한 상황 • 층조인트 라인과 표면 거칠음, 색상 차이가 눈에 띄는 상태 • 노출콘크리트는 작은 색 차이나 단차, 보수 흔적도 눈에 잘 띄기 때문에 단순히 메우는 작업이 아니라 \"기존 콘크리트와 얼마나 자연스럽게 이어지느냐\"가 핵심이라는 판단 • 빛을 받는 방향에 따라 보수 부위가 더 도드라져 보일 수 있어 컬러 조색과 질감 맞춤 작업이 중요하다고 판단",
    "method": "1. 층조인트 및 불량부 정리 2. 전용 보수재 배합 및 컬러 조색 3. 면 정리 및 패턴 조율 4. 전체 질감 균일화 작업 5. 주변 콘크리트와 자연스럽게 연결되는 최종 마감",
    "result": "• 층조인트의 이질감이 줄어들고 전체 면이 한층 정돈된 느낌으로 개선 • 멀리서뿐 아니라 가까이에서도 자연스럽게 이어지는 방향으로 완성 • 원문 코멘트: \"노출콘크리트 보수는 단순 미장이 아니라 '콘크리트의 표정을 다시 만드는 작업'에 가깝습니다\"",
    "representative_image": "assets/images/case-studies/case-042-floor-joint-exposed-concrete-repair-color-matching/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-042-floor-joint-exposed-concrete-repair-color-matching/before-01.jpg",
      "assets/images/case-studies/case-042-floor-joint-exposed-concrete-repair-color-matching/before-02.jpg",
      "assets/images/case-studies/case-042-floor-joint-exposed-concrete-repair-color-matching/before-03.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-042-floor-joint-exposed-concrete-repair-color-matching/process-01.jpg",
      "assets/images/case-studies/case-042-floor-joint-exposed-concrete-repair-color-matching/process-02.jpg",
      "assets/images/case-studies/case-042-floor-joint-exposed-concrete-repair-color-matching/process-03.jpg",
      "assets/images/case-studies/case-042-floor-joint-exposed-concrete-repair-color-matching/process-04.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-042-floor-joint-exposed-concrete-repair-color-matching/after-01.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-042-floor-joint-exposed-concrete-repair-color-matching/representative.jpg",
    "after": "assets/images/case-studies/case-042-floor-joint-exposed-concrete-repair-color-matching/after-01.jpg",
    "before": "assets/images/case-studies/case-042-floor-joint-exposed-concrete-repair-color-matching/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-042-floor-joint-exposed-concrete-repair-color-matching/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-041-exposed-concrete-logo-wall-repair-color-correction",
    "source": "obsidian",
    "case_no": "041",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 041.md",
    "draft_file": "Wiki/홈페이지/발행대기/exposed-concrete-logo-wall-repair-color-correction.md",
    "review_required": true,
    "title": "음각 로고 노출콘크리트 벽체 파손·오염 면보수 및 색보정",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "파손·오염·색편차가 있던 음각 로고 노출콘크리트 벽체를 입체감과 빛 방향을 고려해 면보수·색보정한 사례.",
    "problem": "• 로고 부분 콘크리트 글자의 파손, 오염, 색편차 • 벽체 전체적으로 면 불균형 • 입체 음각 로고 특성상 단순 면보수가 아니라 빛 방향과 그림자까지 고려한 정리가 필요하다는 판단 • 노출콘크리트는 단순히 메우는 작업이 아니라 \"기존 콘크리트와 얼마나 자연스럽게 연결되느냐\"가 핵심이라는 원칙 하에 진행",
    "method": "• 로고 부분 파손·오염 부위 면보수 • 전체 밸런스에 맞춘 색보정 • 빛 방향과 그림자를 고려한 입체감 정리 (구체적 배합비, 자재명, 단계별 공정 순서는 원문에 명시되지 않음 — 다수의 시공중 사진만 나열되어 있고 서술은 개괄적)",
    "result": "• 기존 얼룩과 이질감이 줄어들고, 로고의 입체감과 노출콘크리트 특유의 질감이 깔끔하게 살아남",
    "representative_image": "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/before-01.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/before-02.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/before-03.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/before-04.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/before-05.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/before-06.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/before-07.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/process-01.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/process-02.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/process-03.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/process-04.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/process-05.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/process-06.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/process-07.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/process-08.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/process-09.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/process-10.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/process-11.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/after-01.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/after-02.jpg",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/after-03.png",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/after-04.png",
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/after-05.png"
    ],
    "thumbnail": "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/representative.jpg",
    "after": "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/after-01.jpg",
    "before": "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-041-exposed-concrete-logo-wall-repair-color-correction/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-040-window-surround-exposed-concrete-color-matching-repair",
    "source": "obsidian",
    "case_no": "040",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 040.md",
    "draft_file": "Wiki/홈페이지/발행대기/window-surround-exposed-concrete-color-matching-repair.md",
    "review_required": true,
    "title": "창호 주변 노출콘크리트 면보수 및 색상 매칭 (제주, 6개 구간)",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "창호 주변 노출콘크리트의 거친 면과 단차, 타설 오차를 6개 구간에 걸쳐 기존 콘크리트 컬러·질감에 맞춰 보수한 제주 지역 사례.",
    "problem": "• 창 주변 콘크리트 면의 거친 부분과 단차 • 타설 오차, 면 불량, 몰탈 자국, 색 번짐 • 노출콘크리트는 일반 도장면과 달리 작은 색 차이와 미세한 단차도 바로 눈에 띄기 때문에 보수 완성도가 중요하다는 판단 • 보수 작업을 단순히 메우는 개념이 아니라 기존 콘크리트의 흐름과 표면 질감을 이어주는 작업으로 접근 • 모서리 라인과 창호 접합부는 직선 라인이 무너지지 않도록 세밀하게 정리하는 것이 핵심 포인트로 강조됨",
    "method": "• 창 주변 콘크리트 면의 거친 부분과 단차 정리 • 기존 콘크리트 컬러와 질감을 최대한 자연스럽게 맞춤 • 얇은 미장과 샌딩, 컬러 조율을 반복 진행 • 모서리 라인과 창호 접합부 정밀 정리 (구체적 배합비, 자재명, 공정 순서 번호는 원문에 명시되지 않음 — 서술형 설명 중심)",
    "result": "• 6개 구간 모두 시공전/시공후 비교 사진으로 확인 가능 • 빛을 받았을 때도 이질감이 적도록 마감 • 원문 결론: \"노출콘크리트는 결국 '얼마나 티 안 나게 보수하느냐'가 핵심입니다\"",
    "representative_image": "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/before-01.jpg",
      "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/before-02.jpg",
      "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/before-03.jpg",
      "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/before-04.jpg",
      "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/before-05.jpg",
      "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/before-06.jpg",
      "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/before-07.jpg"
    ],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/after-01.jpg",
      "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/after-02.jpg",
      "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/after-03.jpg",
      "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/after-04.jpg",
      "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/after-05.jpg",
      "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/after-06.jpg",
      "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/after-07.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/representative.jpg",
    "after": "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/after-01.jpg",
    "before": "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-040-window-surround-exposed-concrete-color-matching-repair/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-039-jeju-new-building-retaining-wall-exposed-concrete-repair",
    "source": "obsidian",
    "case_no": "039",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 039.md",
    "draft_file": "Wiki/홈페이지/발행대기/jeju-new-building-retaining-wall-exposed-concrete-repair.md",
    "review_required": false,
    "title": "제주 신축현장 옹벽 노출콘크리트 질감 복원 면보수",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "신축 현장 옹벽의 색 편차, 미세 벌집, 조인트 불균형 등을 자연스러운 질감 복원 방식으로 개선한 제주 지역 면보수 사례.",
    "problem": "• 콘크리트 색 편차 • 미세 벌집(공극) • 거친 면 • 조인트 주변 불균형 • 면 거칠음, 부분 백화, 색상 불균형, 조인트 라인 흐트러짐, 폼타이 주변 미세 하자 • 노출콘크리트는 일반 미장과 달리 단순히 메꾸는 작업이 아니라 기존 콘크리트의 질감과 분위기를 자연스럽게 연결하는 것이 핵심이라는 판단 • 전체 면의 흐름을 살리면서 콘크리트 특유의 재료감을 유지하는 방향으로 작업 방향 설정 • 너무 깨끗하게 마감하면 이질감이 생기고, 반대로 질감 정리가 부족하면 완성도가 떨어진다는 판단 하에 균형점을 찾음",
    "method": "1. 면 정리 후 취약부 박막면보수 진행 2. 조인트 라인 재정리 3. 콘크리트 컬러에 맞춰 톤 조절 4. 과도하게 새것처럼 보이지 않도록 자연스러운 질감과 농담을 살려 마감 5. 재료 배합, 수분 타이밍, 압착감, 워시 질감까지 전체 흐름을 맞추는 작업 진행",
    "result": "• 전체 면이 자연스럽게 정리되면서 조인트 라인과 콘크리트 패널 느낌이 안정감 있게 개선 • 색상 불균형과 조인트 라인 흐트러짐이 해소됨",
    "representative_image": "assets/images/case-studies/case-039-jeju-new-building-retaining-wall-exposed-concrete-repair/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-039-jeju-new-building-retaining-wall-exposed-concrete-repair/before-01.jpg",
      "assets/images/case-studies/case-039-jeju-new-building-retaining-wall-exposed-concrete-repair/before-02.jpg",
      "assets/images/case-studies/case-039-jeju-new-building-retaining-wall-exposed-concrete-repair/before-03.jpg",
      "assets/images/case-studies/case-039-jeju-new-building-retaining-wall-exposed-concrete-repair/before-04.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-039-jeju-new-building-retaining-wall-exposed-concrete-repair/process-01.jpg",
      "assets/images/case-studies/case-039-jeju-new-building-retaining-wall-exposed-concrete-repair/process-02.jpg",
      "assets/images/case-studies/case-039-jeju-new-building-retaining-wall-exposed-concrete-repair/process-03.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-039-jeju-new-building-retaining-wall-exposed-concrete-repair/after-01.jpg",
      "assets/images/case-studies/case-039-jeju-new-building-retaining-wall-exposed-concrete-repair/after-02.jpg",
      "assets/images/case-studies/case-039-jeju-new-building-retaining-wall-exposed-concrete-repair/after-03.jpg",
      "assets/images/case-studies/case-039-jeju-new-building-retaining-wall-exposed-concrete-repair/after-04.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-039-jeju-new-building-retaining-wall-exposed-concrete-repair/representative.jpg",
    "after": "assets/images/case-studies/case-039-jeju-new-building-retaining-wall-exposed-concrete-repair/after-01.jpg",
    "before": "assets/images/case-studies/case-039-jeju-new-building-retaining-wall-exposed-concrete-repair/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-039-jeju-new-building-retaining-wall-exposed-concrete-repair/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-038-column-section-repair-conchae-pattern-two-columns",
    "source": "obsidian",
    "case_no": "038",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 038.md",
    "draft_file": "Wiki/홈페이지/발행대기/column-section-repair-conchae-pattern-two-columns.md",
    "review_required": false,
    "title": "기둥 골재 노출 단면보수 및 콘채패턴 마감 (2개 기둥 사례)",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "골재 절단면이 노출된 기둥 2곳의 단면보수와 콘채패턴 마감 과정. 단면보수 단계부터 표면 연출, 실무 판단 포인트까지 기록.",
    "problem": "• 기둥단변 #1: 골재절단표면 노출로 보수 필요 • 기둥단면 #2: 배부름으로 면갈기를 과하게 하여 골재 자갈까지 절단면이 노출됨 — 깊은 곳 보수, 표면보수 등이 필요한 상태 • 단면보수는 단순히 메우는 개념이 아니라 마감까지 이어질 수 있는 표면 상태를 만드는 것이 핵심으로 판단 (원문: \"이 단계에서 결과가 거의 70% 결정됩니다\") • 보수 후 방향 설정에서 두 가지 선택지 검토: 1) 완전히 덮어 새 콘크리트처럼 만들기 2) 질감을 살려 디자인으로 가져가기 • 표면 연출은 \"반투명하게 눌러주는 느낌\"의 중간 지점을 지향 — 너무 덮으면 페인트처럼 보이고, 덜 건드리면 보수 티가 남는다는 판단",
    "method": "1. 단면보수 상태 확보 — 고강도 보수몰탈로 구조적 안정화, 들뜸 없이 밀착, 골재가 자연스럽게 드러날 수 있는 상태, 패치 느낌 최소화 2. 노출콘크리트 방향 설정 (질감 살릴지 완전히 덮을지 판단) 3. 표면 연출 — 콘채패턴 방식으로 진행, 톤은 정리하되 인위적 느낌은 줄이는 방향 4. 결과 확인 — 톤 정리 + 인위적 느낌 최소화 5. 실무 포인트 — 단면보수 단계에서 마감까지 고려, 질감은 남기고 톤만 잡는 방향, 마지막은 보호코팅으로 마무리 기둥단면 #2는 동일한 방식(단면보수 → 콘채패턴 → 보호코팅)으로 진행됨 (원문: \"1차보수\" → \"보수완료\" 순서로 사진 기록).",
    "result": "• 완성된 표면은 톤이 정리되어 있고 인위적인 느낌이 줄어든 상태로 마감 • 원문 총평: \"노출콘크리트는 '잘 만드는 기술'보다 '어디까지 남길지 판단하는 감각'이 더 중요합니다\"",
    "representative_image": "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/before-01.jpg",
      "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/before-02.jpg",
      "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/before-03.jpg",
      "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/before-04.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/process-01.jpg",
      "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/process-02.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/after-01.jpg",
      "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/after-02.jpg",
      "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/after-03.jpg",
      "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/after-04.jpg",
      "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/after-05.jpg",
      "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/after-06.jpg",
      "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/after-07.jpg",
      "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/after-08.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/representative.jpg",
    "after": "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/after-01.jpg",
    "before": "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-038-column-section-repair-conchae-pattern-two-columns/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-037-retaining-wall-conchae-spray-stain-removal",
    "source": "obsidian",
    "case_no": "037",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 037.md",
    "draft_file": "Wiki/홈페이지/발행대기/retaining-wall-conchae-spray-stain-removal.md",
    "review_required": false,
    "title": "노출콘크리트 옹벽 얼룩·거친면 콘채뿜칠 개선 시공",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "얼룩과 거친 표면으로 미관이 저하된 노출콘크리트 옹벽을 콘채뿜칠 공법으로 균일한 연그레이 톤으로 개선한 사례.",
    "problem": "• 콘크리트 타설 후 양생 과정에서 발생한 얼룩과 타설 조인트 자국이 그대로 노출되어 지저분한 상태 • 거푸집 탈형 후 표면이 매끄럽지 못하고 거친 상태 • 주변 자연석 축대·수풀과 대비되어 이질적이고 방치된 느낌 • 단순 페인트와 달리 콘크리트 미세 기공을 채우면서 표면 강도를 높이는 콘채뿜칠 공법을 적용하기로 판단 • 균일한 톤을 만들기 위해 얼룩진 부위가 비치지 않도록 두께를 균일하게 뿜칠 • 기존 옹벽의 메지(줄눈) 라인은 손상시키지 않고 그대로 살려 입체감 유지",
    "method": "[시공과정 — 원문 기록] 1. 균열보수 2. 전체 샌딩 3. 콘채 라이트그레이 뿜칠 4. 방수코팅제 뿜칠 핵심 시공 포인트: • 뿜칠 전 느슨한 부위·이물질 제거하는 바탕 정리 철저히 진행 • 균일한 두께로 뿜칠하여 톤 맞춤 • 메지 라인을 손상시키지 않고 그대로 살려 입체감 유지",
    "result": "• 지저분했던 얼룩과 타설 자국이 완전히 사라지고 고급스러운 연그레이 톤의 균일한 컬러로 마감 • 거칠었던 표면이 메워져 시각적으로 매끈한 질감으로 개선 • 우측 하단 비정형적 마감 부위나 기존 구조적 라인은 그대로 살리면서 표면만 정리해 이질감 없음 • 주변 자연석·수풀과 어우러져 완성도 있는 공간으로 개선",
    "representative_image": "assets/images/case-studies/case-037-retaining-wall-conchae-spray-stain-removal/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-037-retaining-wall-conchae-spray-stain-removal/before-01.jpg",
      "assets/images/case-studies/case-037-retaining-wall-conchae-spray-stain-removal/before-02.jpg",
      "assets/images/case-studies/case-037-retaining-wall-conchae-spray-stain-removal/before-03.jpg"
    ],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-037-retaining-wall-conchae-spray-stain-removal/after-01.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-037-retaining-wall-conchae-spray-stain-removal/representative.jpg",
    "after": "assets/images/case-studies/case-037-retaining-wall-conchae-spray-stain-removal/after-01.jpg",
    "before": "assets/images/case-studies/case-037-retaining-wall-conchae-spray-stain-removal/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-037-retaining-wall-conchae-spray-stain-removal/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-036-panel-house-exterior-insulation-conchae-vintage-finish",
    "source": "obsidian",
    "case_no": "036",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 036.md",
    "draft_file": "Wiki/홈페이지/발행대기/panel-house-exterior-insulation-conchae-vintage-finish.md",
    "review_required": false,
    "title": "판넬주택 외단열 보강 + 콘채 빈티지 노출콘크리트 마감",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "샌드위치 판넬 주택의 외벽 단열 성능과 미관을 동시에 개선한 사례. 단열재 부착, 메쉬 미장부터 콘채 패턴·코팅까지 전 공정과 사용 자재를 기록.",
    "problem": "• 샌드위치 판넬로 지어진 주택 — 효율적이나 시각적으로 가볍고 단열 성능이 아쉬운 상태 • 원문 표현: \"시각적인 '가벼움'과 단열의 아쉬움이 늘 숙제\" • 단순히 표면만 칠하는 방식이 아니라, 단열 보강(기초)과 질감 마감(피부)을 함께 만드는 접근으로 판단 • 단열재 부착으로 판넬의 열교 현상을 차단하고 외벽 볼륨감 확보 • 메쉬 미장으로 균열을 방지하고 마감재와의 접착력 극대화 • 콘채 마감은 인위적인 매끄러움이 아닌 시멘트 특유의 거칠고 자연스러운 얼룩·질감을 살리는 방향으로 결정",
    "method": "1. 단열재 부착, 메쉬 미장 후 콘채 미장 - 기존 판넬면을 가볍게 샌딩 - 폼본드와 화스너를 이용해 단열재 부착 - 단열재 위에 메쉬를 감아 균열 방지 및 마감재 접착력 강화 2. 콘채(Concrete Art) 마감 — 시멘트 특유의 거칠고 자연스러운 얼룩과 질감을 살려 마감 3. 단조로운 콘채 미장 위에 추가로 콘채 패턴 작업 후 코팅 완료",
    "result": "• 무채색 콘채 마감이 주변과 이질감 없이 어우러지며, 건물이 땅에 안정적으로 안착한 느낌 형성 • 외단열을 통해 판넬 주택의 취약점인 단열 성능 개선과 미적 완성도를 동시에 확보 • 원문 코멘트: \"손맛의 미학\", \"빛의 각도에 따라 면의 표정이 달라집니다\", \"건물이 땅에 안정적으로 안착한 느낌\"",
    "representative_image": "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/before-01.jpg",
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/before-02.jpg",
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/before-03.jpg",
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/before-04.jpg",
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/before-05.jpg",
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/before-06.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/process-01.jpg",
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/process-02.jpg",
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/process-03.jpg",
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/process-04.jpg",
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/process-05.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/after-01.jpg",
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/after-02.jpg",
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/after-03.jpg",
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/after-04.jpg",
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/after-05.jpg",
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/after-06.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/representative.jpg",
    "after": "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/after-01.jpg",
    "before": "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-036-panel-house-exterior-insulation-conchae-vintage-finish/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard",
    "source": "obsidian",
    "case_no": "035",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 035.md",
    "draft_file": "Wiki/홈페이지/발행대기/gangnam-clothing-store-conchae-gray-pattern-plasterboard.md",
    "review_required": true,
    "title": "강남 의류매장 석고보드 위 콘채 그레이 패턴 노출콘크리트 시공",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "강남 의류매장 내부 석고보드 벽체에 콘채 그레이 패턴을 적용해 빈티지한 노출콘크리트 감성을 연출한 시공 사례.",
    "problem": "• 기존 석고보드 마감 상태 • 신축이 아닌 기존 건물 (원문: \"신축이 아니어도 가능합니다. 기존 석고보드 위에 콘크리트 질감 표현이 가능합니다.\") • 의류매장 특성상 벽이 튀면 안 되고 제품이 돋보여야 한다는 요구 — 강한 대비보다 은은한 명도 차이 중심으로 컨셉 설정 • 차가운 그레이톤 기반, 채도를 낮춘 빈티지 무드, 조명 아래서 자연스럽게 살아나는 패턴을 목표로 설정 • 패턴은 일정하게 찍지 않고 부직포와 붓터치를 혼합해 자연스러운 흐름을 의도 (얼룩이 아닌 \"레이어\"로 보이도록 조절)",
    "method": "1. 바탕면 정리 및 조인트 보강 2. 콘채 올퍼티 1차 베이스 형성 3. 그레이 베이스 톤 정리 4. 콘채 그레이 패턴 작업 5. 채도 감소 워시 작업으로 깊이감 형성 6. 무광 코팅 마감 (각 단계별 배합비, 자재 사용량, 소요 시간 등 구체적 수치는 원문에 명시되지 않음)",
    "result": "• 천장 노출콘크리트와 조화, 우드 선반과 대비, 블랙 가구와 균형을 이루는 공간 연출 • 블랙 가구와 그레이 벽의 조합으로 묵직하면서도 세련된 분위기 형성 • 원문 코멘트: \"사진보다 실제 현장에서 보는 질감이 훨씬 깊습니다\" • 추천 적용 공간으로 의류매장, 카페, 쇼룸, 갤러리, 빈티지 컨셉 상업공간, 석고보드 노출콘크리트 연출이 필요한 공간을 제시",
    "representative_image": "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/before-01.jpg",
      "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/before-02.jpg",
      "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/before-03.jpg",
      "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/before-04.jpg",
      "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/before-05.jpg"
    ],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/after-01.jpg",
      "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/after-02.jpg",
      "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/after-03.jpg",
      "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/after-04.jpg",
      "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/after-05.jpg",
      "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/after-06.jpg",
      "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/after-07.jpg",
      "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/after-08.jpg",
      "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/after-09.jpg",
      "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/after-10.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/representative.jpg",
    "after": "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/after-01.jpg",
    "before": "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-035-gangnam-clothing-store-conchae-gray-pattern-plasterboard/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-034-gray-tone-concrete-texture-drywall-cafe-gallery",
    "source": "obsidian",
    "case_no": "034",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 034.md",
    "draft_file": "Wiki/홈페이지/발행대기/gray-tone-concrete-texture-drywall-cafe-gallery.md",
    "review_required": false,
    "title": "석고보드 바탕 그레이톤 노출콘크리트 질감 표현 (카페·갤러리형 상업공간)",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "구조체 노출이 어려운 상업공간에서 석고보드 바탕면 위에 차갑지 않으면서 깊이감 있는 그레이 톤 콘크리트 텍스처를 구현한 사례. 올퍼티부터 무광 코팅까지 6단계 공정을 기록.",
    "problem": "• 바탕면은 석고보드 • 최근 상업공간에서 구조 노출이 어려운 이유로 단열/설비 문제, 리모델링 현장, 기존 마감 위 덧시공 필요, 공기 단축 등이 원문에 나열됨 • 구체적인 현장 위치/업종은 명시되지 않으나, 카페·갤러리형 상업공간·병원·쇼룸·리모델링 프로젝트에 적합하다고 소개됨 • 구조 변경 없이 공간의 무게감과 완성도를 동시에 확보해야 하는 과제 • 패턴을 균일하게 찍지 않고, 실제 콘크리트처럼 농담 차이를 두어 깊이를 형성하는 방향으로 판단 — 가까이서는 질감이 살아있고 멀리서는 하나의 안정된 면으로 보이도록 조율 • 코팅은 단순 보호가 아니라 오염 방지, 스크래치 저항성, 색감 고정, 유지관리 편의성을 종합적으로 고려한 선택 — 상업공간 특성상 손자국·마찰·오염 관리가 중요하다는 판단 • 광이 과하게 올라오지 않도록 콘크리트 질감은 유지하면서 내구성만 보강하는 무광 코팅 방식을 채택",
    "method": "1. 바탕면 올퍼티 정리 2. 평활도 확보 후 건조 3. 콘채 그레이 베이스 형성 4. 농도 조절한 패턴 반복 레이어링 5. 톤 조율 및 밀도 정리 6. 무광 코팅 마감",
    "result": "• 넓은 창면으로 들어오는 자연광에 따라 그레이 톤의 표정이 달라지는 결과 확인 — 낮에는 부드럽고, 조명이 들어오면 깊이감이 강조됨 • 공간이 과하게 무거워지지 않으면서 정제된 분위기를 형성 • 서울·수도권 상시 시공팀 운영, 제주 현장도 진행 가능하다고 안내됨",
    "representative_image": "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/representative.jpg",
    "before_images": [],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-01.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-02.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-03.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-04.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-05.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-06.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-07.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-08.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-09.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-10.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-11.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-12.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-13.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-14.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-15.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-16.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-17.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-18.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-19.jpg",
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-20.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/representative.jpg",
    "after": "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/after-01.jpg",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-034-gray-tone-concrete-texture-drywall-cafe-gallery/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-033-storefront-drywall-concrete-aging-gray-pattern-technique",
    "source": "obsidian",
    "case_no": "033",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 033.md",
    "draft_file": "Wiki/홈페이지/발행대기/storefront-drywall-concrete-aging-gray-pattern-technique.md",
    "review_required": false,
    "title": "석고보드 마감 상가 콘크리트 에이징 표현 (콘채 그레이톤 패턴 시공)",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "구조체를 노출하지 않고 석고보드 위에서 콘크리트의 깊이감과 시간의 흔적을 색감·레이어링으로 표현한 상가 시공 사례. 올퍼티-패턴레이어링-채도감소 3단계 공정을 상세 기록.",
    "problem": "• 바탕면은 석고보드 (상가 내부, 보양작업과 줄퍼티가 진행된 상태) • 시공 전 샘플보드를 제작하여 아이보리톤과 그레이톤을 비교했고, 최종적으로 그레이톤을 바탕으로 결정 • 너무 매끈한 면은 콘크리트 특유의 깊이를 담기 어렵다는 판단 하에, 미세한 텍스처를 남긴 상태로 바탕을 형성하기로 결정 • 그레이 바탕임에도 아이보리 패턴을 먼저 올리는 이유: 시간이 지나며 층이 드러나는 듯한 깊이감을 표현하기 위함 • 콘볼트 자리나 줄눈을 별도로 만들지 않고, 표면의 색감과 농도 차이만으로 빈티지한 분위기를 완성하기로 판단",
    "method": "1단계 — 바탕면 형성 (콘채 그레이톤 올퍼티) • 기존 석고보드 면 위에 콘채로 전체 올퍼티 작업 • 단순 평활 작업이 아니라 이후 패턴이 자연스럽게 얹힐 수 있는 베이스를 만드는 과정 • 미세한 텍스처를 남긴 상태로 바탕 형성 2단계 — 패턴 레이어링 작업 • 밝은 그레이 바탕 위에 두 가지 톤을 레이어링 • 1차: 아이보리 패턴 • 2차: 그레이톤 패턴 (아이보리 패턴 위에 중첩) • 색이 덮이고 드러나는 자연스러운 명암 형성 • 콘볼트 자리/줄눈 없이 색감·농도 차이만으로 빈티지 분위기 완성 3단계 — 채도 감소 에이징 작업 • 전체 톤을 정리하고 과하게 튀는 부분을 눌러줌 • 균일하게 뿌리지 않고, 구름이 스며든 듯 불규칙하게 작업하여 몽환적이면서도 깊이 있는 분위기 형성 • 이 과정을 통해 신규 시공면이 아닌, 시간이 지나 자연스럽게 에이징된 콘크리트 느낌 구현 시공 특징 정리 (원문 요약) • 석고보드 위 콘크리트 질감 표현 • 콘채 그레이톤 베이스 올퍼티 • 아이보리 + 그레이 레이어링 패턴 • 채도 감소 에이징 마감 • 줄눈·볼트 없이 색감과 명암으로 빈티지 구현",
    "result": "• 석고보드 마감 공간에서도 충분히 깊이 있는 콘크리트 에이징 표현이 가능함을 보여주는 결과로 정리됨 • 현장 조건에 맞춘 샘플보드 제작 후 상담을 진행한다는 시공 프로세스 안내로 마무리",
    "representative_image": "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/before-01.jpg",
      "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/before-02.jpg",
      "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/before-03.jpg",
      "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/before-04.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/process-01.jpg",
      "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/process-02.jpg",
      "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/process-03.jpg",
      "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/process-04.jpg",
      "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/process-05.jpg",
      "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/process-06.jpg",
      "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/process-07.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/after-01.jpg",
      "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/after-02.jpg",
      "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/after-03.jpg",
      "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/after-04.jpg",
      "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/after-05.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/representative.jpg",
    "after": "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/after-01.jpg",
    "before": "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-033-storefront-drywall-concrete-aging-gray-pattern-technique/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-032-vintage-concrete-storefront-gray-ivory-pattern-layering",
    "source": "obsidian",
    "case_no": "032",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 032.md",
    "draft_file": "Wiki/홈페이지/발행대기/vintage-concrete-storefront-gray-ivory-pattern-layering.md",
    "review_required": false,
    "title": "상가 석고보드 빈티지 콘크리트 표현 (그레이+아이보리 패턴 레이어링)",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "상가 내부 석고보드 벽체에 빈티지 콘크리트 표현을 요청받아, 콘채 올퍼티 후 아이보리·그레이 패턴을 조합하고 채도감소 작업으로 에이징한 시공 사례.",
    "problem": "• 바탕면은 석고보드 (상가 내부) • 시공 전 샘플보드로 건축주와 미팅을 진행 — 그레이톤과 아이보리톤 중 그레이톤을 최종 선정 • 바탕면이 그레이톤으로 결정되었더라도, 아이보리 패턴을 1차로 먼저 시공한 뒤 그레이톤을 2차로 패턴을 찍는 레이어링 순서를 채택 • 예전 방식(콘볼트 자리나 줄눈을 인위적으로 만드는 방식) 대신, 표면의 색감과 명암만으로 빈티지함을 표현하는 방향으로 판단 • 최종 뿜칠은 불규칙하게 뿌려 구름패턴의 몽환적 분위기를 의도",
    "method": "1. 보양작업 후 줄퍼티 2. 석고보드면 콘채 올퍼티 3. 기본 샌딩 후 패턴생성 및 에이징작업 4. 바탕면(밝은 그레이) 위에 아이보리 패턴 1차 시공 5. 그레이패턴 2차 시공 — 아이보리 패턴 위에 레이어링 6. 최종 뿜칠을 불규칙하게 적용해 구름패턴 몽환적 분위기 형성 7. 콘볼트 자리나 줄눈은 만들지 않고, 표면 색감과 명암으로만 빈티지함 표현 원문에 자연광/조명 등 빛의 각도에 따라 색상이 다르게 보일 수 있다는 주의사항이 명시됨.",
    "result": "• 그레이톤 바탕 위에 아이보리·그레이 패턴이 레이어링된 빈티지 콘크리트 벽면 완성 • 구름패턴의 몽환적 분위기를 갖는 저채도 감성벽체로 마무리",
    "representative_image": "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/representative.jpg",
    "before_images": [],
    "process_images": [
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/process-01.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/process-02.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/process-03.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/process-04.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/process-05.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/process-06.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/process-07.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/process-08.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/process-09.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/process-10.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/process-11.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/process-12.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/process-13.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/process-14.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/process-15.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-01.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-02.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-03.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-04.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-05.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-06.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-07.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-08.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-09.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-10.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-11.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-12.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-13.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-14.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-15.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-16.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-17.jpg",
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-18.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/representative.jpg",
    "after": "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/after-01.jpg",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-032-vintage-concrete-storefront-gray-ivory-pattern-layering/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-031-kolon-sport-myeongdong-flagship-concrete-wall-art",
    "source": "obsidian",
    "case_no": "031",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 031.md",
    "draft_file": "Wiki/홈페이지/발행대기/kolon-sport-myeongdong-flagship-concrete-wall-art.md",
    "review_required": false,
    "title": "코오롱스포츠 명동 플래그십 스토어 콘채 콘크리트 월아트 시공 (매장 오픈 후기)",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "2025년 12월 시공한 코오롱스포츠 명동 플래그십 스토어의 콘채 벽체 시공이 매장 오픈으로 결과가 공개된 사례. 하이퍼텍스쳐, 부분 콘크리트 리페어, 채도저감, 그라데이션 뿜칠 기법을 정리.",
    "problem": "• 매장 인테리어 벽체 시공 대상 (기존 면 상태에 대한 구체적 서술은 원문에 명시되지 않음) • 시공 당시(2025년 12월)에는 조명이 없는 상태로 촬영되어 매장 오픈 후 조명이 들어간 사진과 비교됨 • 벽은 공간 내부 인테리어를 돋보이게 하는 배경이 되어야 하며, 자연스럽고 오래 보아도 질리지 않아야 한다는 디자인 원칙 • 벽체 음각의 표현이 조명을 받으면 빈티지한 느낌을 더한다는 점을 확인 • 벽체에는 다양한 치핑 하이퍼텍스쳐, 부분적인 콘크리트 리페어 기술, 채도를 낮추는 채도저감기술, 콘채를 이용한 그라데이션 뿜칠 등이 종합적으로 사용됨",
    "method": "• 하이퍼텍스쳐 치핑 • 부분 콘크리트 리페어 • 채도저감 기법 • 콘채 그라데이션 뿜칠 구체적인 공정 순서와 세부 배합비는 본 노트에 명시되지 않으며, 관련 세부 공정은 아래 연계 사례에 기록되어 있음: • Raw/노출콘크리트 시공기술사례 - 026.md (하이퍼텍스쳐 + 수묵화 워시 + 콘채뿜칠) • Raw/노출콘크리트 시공기술사례 - 028.md (더 거칠게 2단계 텍스쳐 콘채 표현)",
    "result": "• 매장 오픈 후 조명이 설치된 상태에서 촬영한 사진은 시공 중 촬영본보다 확실히 결과물이 돋보인다고 평가됨 • 벽체 음각 표현이 조명 아래에서 빈티지한 느낌을 더하는 효과 확인 • 참고 뉴스 기사: 코오롱FnC의 명동 플래그십 스토어 오픈 소식 (중앙일보, 2026년 1월 보도) — 매장 자체에 대한 상세 정보는 해당 언론 보도 참고",
    "representative_image": "assets/images/case-studies/case-031-kolon-sport-myeongdong-flagship-concrete-wall-art/representative.jpg",
    "before_images": [],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-031-kolon-sport-myeongdong-flagship-concrete-wall-art/after-01.jpg",
      "assets/images/case-studies/case-031-kolon-sport-myeongdong-flagship-concrete-wall-art/after-02.jpg",
      "assets/images/case-studies/case-031-kolon-sport-myeongdong-flagship-concrete-wall-art/after-03.jpg",
      "assets/images/case-studies/case-031-kolon-sport-myeongdong-flagship-concrete-wall-art/after-04.jpg",
      "assets/images/case-studies/case-031-kolon-sport-myeongdong-flagship-concrete-wall-art/after-05.jpg",
      "assets/images/case-studies/case-031-kolon-sport-myeongdong-flagship-concrete-wall-art/after-06.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-031-kolon-sport-myeongdong-flagship-concrete-wall-art/representative.jpg",
    "after": "assets/images/case-studies/case-031-kolon-sport-myeongdong-flagship-concrete-wall-art/after-01.jpg",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-031-kolon-sport-myeongdong-flagship-concrete-wall-art/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-030-ivory-warmtone-concrete-drywall-pattern",
    "source": "obsidian",
    "case_no": "030",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 030.md",
    "draft_file": "Wiki/홈페이지/발행대기/ivory-warmtone-concrete-drywall-pattern.md",
    "review_required": false,
    "title": "콘채 아이보리 웜톤 노출콘크리트 표현 사례 (그레이톤 대비)",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "석고보드면에 콘채 아이보리를 이용해 웜톤 노출콘크리트를 표현한 사례. 아이보리 바탕과 그레이톤 패턴을 조합하는 배합 순서, 그레이톤 바탕과의 색감 비교를 기록.",
    "problem": "• 바탕면은 석고보드 • 구체적인 현장 위치/용도는 원문에 명시되지 않음 • 아이보리톤 바탕 위에 패턴을 과하게 찍으면 색감의 이질감이 발생할 수 있다는 판단 — 라이트그레이 정도의 옅은 패턴 강도가 적절하다고 결론 • 자연광 촬영 시 각도에 따라 색상이 조금씩 다르게 나타나지만, 그레이톤 바탕과는 확연히 구분된다는 점을 확인",
    "method": "작업순서: 1. 콘채 아이보리 바탕 시공 2. 콘채 그레이 패턴작업 (라이트그레이 또는 미들그레이 사용, 그레이 톤 종류는 상관없음) 3. 저채도 작업 4. 코팅 기술 포인트: 텍스쳐 없이 패턴만으로 에이징(오래된 느낌)을 표현 — 별도의 요철 텍스쳐 작업 없이 패턴 레이어링만으로 결과를 냄. 아이보리톤 바탕 위에는 패턴을 과하지 않게, 라이트그레이 정도 강도로만 찍어야 색감 이질감이 없다는 것이 핵심 노하우로 기록됨.",
    "result": "• 그레이톤 바탕과 확연히 구분되는 웜톤(아이보리) 노출콘크리트 표현 완성 • 좌측(그레이톤 바탕) / 우측(아이보리톤 바탕) 비교 사진으로 톤 차이를 명확히 제시",
    "representative_image": "assets/images/case-studies/case-030-ivory-warmtone-concrete-drywall-pattern/representative.jpg",
    "before_images": [],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-030-ivory-warmtone-concrete-drywall-pattern/after-01.jpg",
      "assets/images/case-studies/case-030-ivory-warmtone-concrete-drywall-pattern/after-02.jpg",
      "assets/images/case-studies/case-030-ivory-warmtone-concrete-drywall-pattern/after-03.jpg",
      "assets/images/case-studies/case-030-ivory-warmtone-concrete-drywall-pattern/after-04.jpg",
      "assets/images/case-studies/case-030-ivory-warmtone-concrete-drywall-pattern/after-05.jpg",
      "assets/images/case-studies/case-030-ivory-warmtone-concrete-drywall-pattern/after-06.jpg",
      "assets/images/case-studies/case-030-ivory-warmtone-concrete-drywall-pattern/after-07.jpg",
      "assets/images/case-studies/case-030-ivory-warmtone-concrete-drywall-pattern/after-08.jpg",
      "assets/images/case-studies/case-030-ivory-warmtone-concrete-drywall-pattern/after-09.jpg",
      "assets/images/case-studies/case-030-ivory-warmtone-concrete-drywall-pattern/after-10.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-030-ivory-warmtone-concrete-drywall-pattern/representative.jpg",
    "after": "assets/images/case-studies/case-030-ivory-warmtone-concrete-drywall-pattern/after-01.jpg",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-030-ivory-warmtone-concrete-drywall-pattern/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-029-vintage-concrete-drywall-gypsum-board-saturation-technique",
    "source": "obsidian",
    "case_no": "029",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 029.md",
    "draft_file": "Wiki/홈페이지/발행대기/vintage-concrete-drywall-gypsum-board-saturation-technique.md",
    "review_required": true,
    "title": "콘채를 이용한 빈티지콘크리트 표현 사례 (석고보드 바탕, 저채도 기법)",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "석고보드 바탕면에 콘채로 다양한 노출콘크리트 표현기법을 적용한 빈티지 콘크리트 표현 사례. 채도감소 강도에 따른 두 가지 비교 예시를 기록.",
    "problem": "• 바탕면은 석고보드 (구조체 콘크리트가 아님) • 구체적인 현장 위치, 용도, 기존 상태는 원문에 명시되지 않음 • 저채도 기법 적용 시 강도 조절 문제: 채도감소를 과감하게 적용한 경우와 가볍게 적용한 경우 두 가지 사례를 비교 제시 • 텍스쳐를 과감하게 표현하는 방향으로 판단",
    "method": "1. 석고보드 바탕면에 텍스쳐 표현 작업 2. 저채도 기법 적용 — 좌측은 채도감소를 과감하게, 우측은 가볍게 적용하여 비교 3. 텍스쳐 작업 후 패턴 표현 4. 채도감소 마무리 5. 코팅 구체적 배합비, 재료 사용량, 작업 소요시간은 원문에 명시되지 않음.",
    "result": "• 저채도 감성벽체 완성 — 빈티지 콘크리트벽 구현 예시로 정리됨 • 채도감소 강도(과감/가볍게)에 따른 표현 차이를 비교 사진으로 제시",
    "representative_image": "assets/images/case-studies/case-029-vintage-concrete-drywall-gypsum-board-saturation-technique/representative.jpg",
    "before_images": [],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-029-vintage-concrete-drywall-gypsum-board-saturation-technique/after-01.jpg",
      "assets/images/case-studies/case-029-vintage-concrete-drywall-gypsum-board-saturation-technique/after-02.jpg",
      "assets/images/case-studies/case-029-vintage-concrete-drywall-gypsum-board-saturation-technique/after-03.jpg",
      "assets/images/case-studies/case-029-vintage-concrete-drywall-gypsum-board-saturation-technique/after-04.jpg",
      "assets/images/case-studies/case-029-vintage-concrete-drywall-gypsum-board-saturation-technique/after-05.jpg",
      "assets/images/case-studies/case-029-vintage-concrete-drywall-gypsum-board-saturation-technique/after-06.jpg",
      "assets/images/case-studies/case-029-vintage-concrete-drywall-gypsum-board-saturation-technique/after-07.jpg",
      "assets/images/case-studies/case-029-vintage-concrete-drywall-gypsum-board-saturation-technique/after-08.jpg",
      "assets/images/case-studies/case-029-vintage-concrete-drywall-gypsum-board-saturation-technique/after-09.jpg",
      "assets/images/case-studies/case-029-vintage-concrete-drywall-gypsum-board-saturation-technique/after-10.jpg",
      "assets/images/case-studies/case-029-vintage-concrete-drywall-gypsum-board-saturation-technique/after-11.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-029-vintage-concrete-drywall-gypsum-board-saturation-technique/representative.jpg",
    "after": "assets/images/case-studies/case-029-vintage-concrete-drywall-gypsum-board-saturation-technique/after-01.jpg",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-029-vintage-concrete-drywall-gypsum-board-saturation-technique/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-028-concrete-wall-art-two-stage-rough-texture-vintage",
    "source": "obsidian",
    "case_no": "028",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 028.md",
    "draft_file": "Wiki/홈페이지/발행대기/concrete-wall-art-two-stage-rough-texture-vintage.md",
    "review_required": false,
    "title": "콘크리트 월아트 사례 - 더 거칠게 2단계 텍스쳐 콘채 표현",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "콘채로 저채도 감성벽체를 구현한 콘크리트 월아트 사례. 낮은 산등성이 텍스쳐, 상하단 질감 차이, 농담 그라데이션을 활용해 배경이 되는 벽면을 완성했다.",
    "problem": "원문에 명시되지 않음 (기존 면 상태에 대한 구체적 서술 없음). • \"벽은 배경입니다. 주인공은 그 벽위에 있습니다\"라는 디자인 원칙 하에, 배경이 되는 벽은 저채도이면서도 불규칙한 가운데 일정한 일관성이 느껴져야 한다는 판단 • 낮은 산등성이를 표현하되, 산등성이는 수묵화 느낌의 짙은 색으로, 산 하단은 맑은 농담으로 처리하는 방식을 채택 • 상단과 하단의 바탕면 텍스쳐 질감 차이를 두어 자연스러움을 강조 • 상단부도 일부 거친 면을 허용하여 인위적이지 않은 질감을 의도",
    "method": "• 낮은 산등성이 텍스쳐 표현 • 상단/하단 바탕면 텍스쳐 질감 차등 적용 • 농담을 이용한 저채도기법 적용 (산등성이는 짙게, 하단은 맑게) • 콘채의 농도조절을 통한 미세한 그라데이션 표현 • 침투성 재료 특성을 활용한 수작업 기법으로 저채도 감성벽체 완성 구체적 배합비, 인력 구성, 작업 소요시간 등은 원문에 명시되지 않음.",
    "result": "• 저채도 감성벽체 완성 — \"세상에서 하나뿐인 유니크한 벽\"으로 정리됨 • 단순한 배경이 아닌 작품 수준의 벽면 결과물로 평가됨",
    "representative_image": "assets/images/case-studies/case-028-concrete-wall-art-two-stage-rough-texture-vintage/representative.jpg",
    "before_images": [],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-028-concrete-wall-art-two-stage-rough-texture-vintage/after-01.jpg",
      "assets/images/case-studies/case-028-concrete-wall-art-two-stage-rough-texture-vintage/after-02.jpg",
      "assets/images/case-studies/case-028-concrete-wall-art-two-stage-rough-texture-vintage/after-03.jpg",
      "assets/images/case-studies/case-028-concrete-wall-art-two-stage-rough-texture-vintage/after-04.jpg",
      "assets/images/case-studies/case-028-concrete-wall-art-two-stage-rough-texture-vintage/after-05.jpg",
      "assets/images/case-studies/case-028-concrete-wall-art-two-stage-rough-texture-vintage/after-06.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-028-concrete-wall-art-two-stage-rough-texture-vintage/representative.jpg",
    "after": "assets/images/case-studies/case-028-concrete-wall-art-two-stage-rough-texture-vintage/after-01.jpg",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-028-concrete-wall-art-two-stage-rough-texture-vintage/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray",
    "source": "obsidian",
    "case_no": "027",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 027.md",
    "draft_file": "Wiki/홈페이지/발행대기/concrete-wall-art-hypertexture-ink-wash-gradient-spray.md",
    "review_required": false,
    "title": "콘채를 이용한 콘크리트 월아트 시공사례 (하이퍼텍스쳐 + 수묵화 워시 + 그라데이션 뿜칠)",
    "location": "",
    "building": "코오롱스포츠 명동 플래그십 스토어",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "상업용 매장 내부에 콘채를 활용해 입체감 있는 하이퍼텍스쳐, 채도를 낮추는 수묵화 워시기법, 그라데이션 뿜칠 등 복합 기법으로 수묵산수화 느낌의 콘크리트 월아트를 구현한 사례.",
    "problem": "• 매장 벽체에 디자인 의도(수묵산수화 느낌)를 구현하기 위한 신규 아트 작업 대상 면 • 구체적인 기존 면 상태(재질/오염 여부 등)는 원문에 명시되지 않음 • 디자인 회사(시안사)의 요청: 수묵산수화 느낌으로, 인위적인 느낌이 없는 자연스러운 콘크리트 물성이 느껴지도록 구현 • 텍스쳐 치핑은 1~4단까지 단계적인 음양각이 느껴지도록 하는 것이 목표 • 산등성이 라인은 살아있으면서 수묵산수화의 느낌이 나도록 하는 것이 기술적 과제로 제시됨 • 인테리어 현장 특성상 야간에만 작업 가능한 조건이었으나, 오히려 타 작업팀 간섭이 없어 유리하게 작용 • 현장에서 다양한 의견을 수렴하고 일부 구간 샘플시공을 병행하며 진행",
    "method": "작업은 A파트(텍스쳐 치핑)와 B파트(색조코팅작업)로 나누어 순서대로 진행됨. A파트 — 텍스쳐 치핑 (하이퍼텍스쳐를 위한 디자인 치핑작업) 1. 맨 하단 기단부 1단은 거칠게 치핑 2. 치핑만으로는 산등성이 선형을 살리기 어려워, 라인 살리는 작업을 별도로 진행 B파트 — 색조작업의 순서 1. 채도 낮추기 (명암 주기 · 수묵화 워시) 2. 색조작업 (콘채를 이용한 그라데이션 뿜칠) 3. 코팅작업 (음각부 내부까지 코팅 미스트 뿜칠)",
    "result": "• 수묵산수화 느낌의 자연스러운 콘크리트 물성 표현 달성 • 콘채가 노출콘크리트 면보수뿐 아니라 다양한 기법으로 디자이너의 의도를 표현하는 데 활용 가능함을 보여주는 사례로 정리됨",
    "representative_image": "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/representative.jpg",
    "before_images": [],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/after-01.jpg",
      "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/after-02.jpg",
      "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/after-03.jpg",
      "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/after-04.jpg",
      "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/after-05.jpg",
      "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/after-06.jpg",
      "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/after-07.jpg",
      "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/after-08.jpg",
      "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/after-09.jpg",
      "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/after-10.jpg",
      "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/after-11.jpg",
      "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/after-12.jpg",
      "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/after-13.jpg",
      "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/after-14.jpg",
      "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/after-15.jpg",
      "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/after-16.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/representative.jpg",
    "after": "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/after-01.jpg",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-027-concrete-wall-art-hypertexture-ink-wash-gradient-spray/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-026-exposed-concrete-interior-restoration-before-after",
    "source": "obsidian",
    "case_no": "026",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 026.md",
    "draft_file": "Wiki/홈페이지/발행대기/exposed-concrete-interior-restoration-before-after.md",
    "review_required": true,
    "title": "인테리어 현장 노출콘크리트면 복원 사례 (미장느낌 없는 형상복원)",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "노출콘크리트면을 유지해야 하지만 현장 여건상 이질감이 발생한 벽체를, 콘채를 이용한 박막미장·샌딩·패턴 작업으로 미장느낌 없이 자연스럽게 복원한 사례.",
    "problem": "• 미장으로 사춤(줄눈/이음부 채움)을 하고 면정리를 진행한 상태 • 그러나 미장 부위와 기존 콘크리트면 사이의 이질감이 남아있음 (원문: \"콘크리트면과의 이질감은 어쩔수 없습니다\") • 노출콘크리트면을 유지해야 하는 요구조건과, 미장 보수로 인한 이질감이라는 현실적 제약 사이의 간극을 해결해야 하는 과제 • 콘채를 이용해 박막미장, 샌딩, 패턴 작업을 조합하여 이질감을 해소하기로 판단 • 상단부는 자연스러운 곡선을 유지시키는 방향으로 처리",
    "method": "1. 콘채를 이용한 박막미장 2. 샌딩 3. 패턴 찍기 (구체적 패턴 종류/도구는 원문에 명시되지 않음) 4. 상단부는 곡선을 자연스럽게 유지 세부 배합비, 소요 시간, 사용 장비 등은 원문에 명시되지 않음.",
    "result": "• Before/After 사진으로 결과를 제시 — 콘채 면복원 후 미장느낌이 없는 콘크리트 형상 복원 결과로 정리됨 • 원문 표현: \"미장느낌없는 콘크리트 형상복원 사례\"",
    "representative_image": "assets/images/case-studies/case-026-exposed-concrete-interior-restoration-before-after/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-026-exposed-concrete-interior-restoration-before-after/before-01.jpg"
    ],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-026-exposed-concrete-interior-restoration-before-after/after-01.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-026-exposed-concrete-interior-restoration-before-after/representative.jpg",
    "after": "assets/images/case-studies/case-026-exposed-concrete-interior-restoration-before-after/after-01.jpg",
    "before": "assets/images/case-studies/case-026-exposed-concrete-interior-restoration-before-after/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-026-exposed-concrete-interior-restoration-before-after/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-024-exposed-concrete-stain-coating-look-binder-buildup-warning",
    "source": "obsidian",
    "case_no": "024",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 024.md",
    "draft_file": "Wiki/홈페이지/발행대기/exposed-concrete-stain-coating-look-binder-buildup-warning.md",
    "review_required": true,
    "title": "노출콘크리트 스테인 '도장 느낌(도막감)' 발생 원인과 이종자재 혼합 주의사항",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "침투형 콘크리트 스테인(콘체)을 덧바를 때 바인더가 축적되어 페인트처럼 보이는 도막감이 생기는 원리와, 먹물·타사 조색제를 섞으면 안 되는 화학적 이유를 설명하는 기술 해설.",
    "problem": "원문에 명시되지 않음 (특정 현장의 시공 전 상태를 다루는 글이 아님). • 더 진한 톤을 원해 콘체를 2회, 3회 과도하게 덧바르면, 안료는 일부 침투하지만 바인더(수지)는 침투하지 못하고 표면에 축적됨 • 이 바인더 축적 층이 콘크리트 기공을 메워 인위적인 광택과 막(Film)을 형성 — 이것이 '페인트 느낌(도막감)'의 정체 • 페인트(안료 중 + 바인더 상, 표면 은폐 목적)와 침투형 스테인/잉크 타입(안료 상 + 바인더 극소, 질감 유지 목적)의 근본적 차이를 대비 설명 • 건축용 먹물을 섞을 경우: 먹물에 포함된 합성수지 바인더, 부동액(글리콜), 방부제 등이 콘체의 바인더 시스템과 화학적으로 충돌 — 안료 응집·분리, 건조 후 끈적임, 부착 실패로 이어질 수 있음 • 타사 수성 조색제/페인트를 섞을 경우: 서로 다른 바인더 시스템이 호환되지 않아 ①상용성 불량(젤리처럼 엉김) ②도막감 심화 ③분필 현상(Chalking, 마른 표면을 문지르면 안료가 그대로 묻어나오는 하자)이 발생할 수 있음. 분필 현상은 표면 전체 재샌딩 외에는 해결책이 없다고 명시됨",
    "method": "• 특정 현장의 시공 공정 기록이 아니므로 원문에 명시되지 않음 • 다만 일반 원칙으로 다음이 언급됨: 콘크리트 타설 후 벽체 샌딩은 침투형 자재가 기공 속으로 스며들게 하기 위한 전제 조건 (박리제·표면 유분이 침투를 막기 때문) • 안료와 바인더의 비율(P/B Ratio)을 정밀하게 제어하는 것이 질감을 살리면서 원하는 톤을 구현하는 핵심 노하우로 언급됨",
    "result": "특정 현장의 시공 결과 기록이 아니므로 원문에 명시되지 않음. 글의 결론은 \"질감은 살리면서 원하는 톤을 구현하려면 안료·바인더 비율을 정밀 제어할 수 있는 전문 기술력이 필요하다\"는 원칙 정리로 마무리됨.",
    "representative_image": "assets/images/case-studies/case-024-exposed-concrete-stain-coating-look-binder-buildup-warning/representative.png",
    "before_images": [],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-024-exposed-concrete-stain-coating-look-binder-buildup-warning/after-01.png",
      "assets/images/case-studies/case-024-exposed-concrete-stain-coating-look-binder-buildup-warning/after-02.png",
      "assets/images/case-studies/case-024-exposed-concrete-stain-coating-look-binder-buildup-warning/after-03.png",
      "assets/images/case-studies/case-024-exposed-concrete-stain-coating-look-binder-buildup-warning/after-04.png",
      "assets/images/case-studies/case-024-exposed-concrete-stain-coating-look-binder-buildup-warning/after-05.png"
    ],
    "thumbnail": "assets/images/case-studies/case-024-exposed-concrete-stain-coating-look-binder-buildup-warning/representative.png",
    "after": "assets/images/case-studies/case-024-exposed-concrete-stain-coating-look-binder-buildup-warning/after-01.png",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-024-exposed-concrete-stain-coating-look-binder-buildup-warning/representative.png"
    ]
  },
  {
    "id": "obsidian-case-022-exposed-concrete-jeju-lightgray-common-area-showcase",
    "source": "obsidian",
    "case_no": "022",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 022.md",
    "draft_file": "Wiki/홈페이지/발행대기/exposed-concrete-jeju-lightgray-common-area-showcase.md",
    "review_required": true,
    "title": "제주도 노출콘크리트 콘채 라이트그레이 단독 시공 쇼케이스",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "공용구간 등 깔끔한 느낌을 원할 때 권장되는 콘채 라이트그레이 단독 시공 사례를 소개하는 쇼케이스성 노트. 무광코팅 마감의 반광 효과와 시공 철학을 다룸.",
    "problem": "원문에 특정 현장의 시공 전 상태(오염, 손상 등)에 대한 설명이 없음 — 완성된 라이트그레이 시공 결과 위주의 소개 사진으로 구성됨. • 공용구간에서 깔끔한 느낌을 원하는 경우 아이보리를 섞지 않고 라이트그레이 단독 시공을 권장 • 도장느낌 없는 자연스러운 노출콘크리트를 원한다면 콘채 스프레이 시공 방식을 권장 • 재료를 진하고 두껍게 칠하면 퍼티작업 흔적은 사라지지만 표면질감도 함께 사라지고 페인트를 칠한 느낌이 난다는 트레이드오프를 설명 — 따라서 두껍게 칠하지 않는 것을 원칙으로 함",
    "method": "구체적인 배합비, 교반 비율, 뿜칠 장비, 공정 순서 등은 본 노트에 명시되어 있지 않음. \"콘채 스프레이 시공\"이라는 방식만 언급됨.",
    "result": "• 콘채 라이트그레이 단독 시공 결과, 콘크리트 오리지널의 자연스러운 질감이 유지되며 전체적으로 일관성 있는 색감 확보 • 무광코팅으로 마무리하되 조명이 반사되면 미세한 반광이 느껴져 깔끔한 인상을 줌 • 바탕의 질감이 그대로 드러나는 시공법이라 일부 구간에서는 퍼티 작업 흔적이 노출된다는 의견도 있었다고 언급됨",
    "representative_image": "assets/images/case-studies/case-022-exposed-concrete-jeju-lightgray-common-area-showcase/representative.jpg",
    "before_images": [],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-022-exposed-concrete-jeju-lightgray-common-area-showcase/after-01.jpg",
      "assets/images/case-studies/case-022-exposed-concrete-jeju-lightgray-common-area-showcase/after-02.jpg",
      "assets/images/case-studies/case-022-exposed-concrete-jeju-lightgray-common-area-showcase/after-03.jpg",
      "assets/images/case-studies/case-022-exposed-concrete-jeju-lightgray-common-area-showcase/after-04.jpg",
      "assets/images/case-studies/case-022-exposed-concrete-jeju-lightgray-common-area-showcase/after-05.jpg",
      "assets/images/case-studies/case-022-exposed-concrete-jeju-lightgray-common-area-showcase/after-06.jpg",
      "assets/images/case-studies/case-022-exposed-concrete-jeju-lightgray-common-area-showcase/after-07.jpg",
      "assets/images/case-studies/case-022-exposed-concrete-jeju-lightgray-common-area-showcase/after-08.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-022-exposed-concrete-jeju-lightgray-common-area-showcase/representative.jpg",
    "after": "assets/images/case-studies/case-022-exposed-concrete-jeju-lightgray-common-area-showcase/after-01.jpg",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-022-exposed-concrete-jeju-lightgray-common-area-showcase/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-020-exposed-concrete-conche-mix-recipe-saturation-guide",
    "source": "obsidian",
    "case_no": "020",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 020.md",
    "draft_file": "Wiki/홈페이지/발행대기/exposed-concrete-conche-mix-recipe-saturation-guide.md",
    "review_required": true,
    "title": "콘채 면보수 배합 레시피와 채도 조절 가이드 (미들그레이·백시멘트·아이보리)",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "노출콘크리트 면보수시 주로 사용하는 콘채 미들그레이2:백시멘트1:아이보리1 배합비의 원리와, 채도 개념을 활용한 콘크리트 색상 제어 노하우를 정리한 기술 메모.",
    "problem": "원문에 명시되지 않음 (특정 현장의 시공 전 상태를 다룬 노트가 아니라 배합 원리를 설명하는 기술 메모임). • 콘채 미들그레이 단독 사용 시 색이 어둡고 탁한 회색이 나올 수 있음 → 백시멘트를 섞어 톤을 밝고 맑게 보정, 기존 콘크리트의 중성 회색톤에 근접시킴 • 콘채 단독은 색 입자가 균일해 너무 깨끗하게 보여 리얼한 콘크리트 느낌에서 벗어남 → 백시멘트로 표면을 뿌옇게 하여 자연스러운 채도감 확보 • 백시멘트는 콘채와 프라이머 사이 점착력 보완, 피막 조절 역할도 하여 얇은 퍼티 시공성을 높임 • 백시멘트를 넣으면 건조 후 색상이 코팅 전과 크게 달라지지 않아 예측 가능한 색감 확보 가능 • \"미들그레이+백시멘트\"는 중성 회색톤(차분/자연스러움), \"라이트그레이 단독\"은 더 밝고 푸른기 도는 회색(차가운 느낌)으로 용도가 다름 — 전자는 \"바탕\", 후자는 \"표현\"의 역할로 구분 • 노출콘크리트의 실제 색은 채도가 거의 없는 중성톤이므로, 채도가 높은 색(연노랑, 연파랑 등)을 쓰면 도장처럼 인위적으로 보인다는 원칙 제시",
    "method": "현장 적용 순서로 다음이 제시됨: 1. 미들그레이+백시멘트+아이보리로 1차 전체 베이스 시공 2. 라이트그레이+아이보리로 레이어 분사 (농담 조절) 3. (선택) 백시멘트만 단독으로 뿌려 백화 얼룩 효과 연출 4. (선택) 검정색 패턴찍기 — 산화철분말, 미들그레이 단독, 먹물 등으로 스펀지 패턴을 찍어 구름 형상 표현 5. (필수) 최종 무광코팅 기본 배합비: 콘채 미들그레이 2 : 백시멘트 1 : 아이보리 1 (면보수 주 사용 비율). 보통은 라이트그레이 1 : 아이보리 1도 병행 사용.",
    "result": "원문에 명시되지 않음 (특정 시공 결과가 아닌 배합·색채 이론 설명 노트).",
    "representative_image": "assets/images/case-studies/case-020-exposed-concrete-conche-mix-recipe-saturation-guide/representative.jpg",
    "before_images": [],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-020-exposed-concrete-conche-mix-recipe-saturation-guide/after-01.jpg",
      "assets/images/case-studies/case-020-exposed-concrete-conche-mix-recipe-saturation-guide/after-02.jpg",
      "assets/images/case-studies/case-020-exposed-concrete-conche-mix-recipe-saturation-guide/after-03.jpg",
      "assets/images/case-studies/case-020-exposed-concrete-conche-mix-recipe-saturation-guide/after-04.jpg",
      "assets/images/case-studies/case-020-exposed-concrete-conche-mix-recipe-saturation-guide/after-05.jpg",
      "assets/images/case-studies/case-020-exposed-concrete-conche-mix-recipe-saturation-guide/after-06.jpg",
      "assets/images/case-studies/case-020-exposed-concrete-conche-mix-recipe-saturation-guide/after-07.jpg",
      "assets/images/case-studies/case-020-exposed-concrete-conche-mix-recipe-saturation-guide/after-08.jpg",
      "assets/images/case-studies/case-020-exposed-concrete-conche-mix-recipe-saturation-guide/after-09.jpg",
      "assets/images/case-studies/case-020-exposed-concrete-conche-mix-recipe-saturation-guide/after-10.jpg",
      "assets/images/case-studies/case-020-exposed-concrete-conche-mix-recipe-saturation-guide/after-11.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-020-exposed-concrete-conche-mix-recipe-saturation-guide/representative.jpg",
    "after": "assets/images/case-studies/case-020-exposed-concrete-conche-mix-recipe-saturation-guide/after-01.jpg",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-020-exposed-concrete-conche-mix-recipe-saturation-guide/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating",
    "source": "obsidian",
    "case_no": "017",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 017.md",
    "draft_file": "Wiki/홈페이지/발행대기/exposed-concrete-jeju-interior-wall-patching-thin-coating.md",
    "review_required": false,
    "title": "제주도 실내벽체 노출콘크리트 패칭·샌딩·박막코팅 시공",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "제주도 실내벽체 노출콘크리트 시공사례. 글자·컵자국 제거를 위한 샌딩, 최소한의 퍼티, 콘채 색상조합과 박막 코팅으로 자연스러운 마감을 만든 과정.",
    "problem": "• 벽면에 글자, 그라인더 컵자국 등 흔적이 남아있음 • 창틀 주변 사춤공간 등 미장이 필요한 부분 존재 • 일부 벽은 감당이 안 될 정도로 손상이 심해 전면 퍼티가 필요한 구간도 있음 • 자연스러운 노출콘크리트 벽체를 위해 패칭과 샌딩에 우선순위를 둠 • 퍼티작업은 가급적 피하고, 감당이 안되는 경우에만 전면 퍼티 적용 (자연스러움을 우선하는 판단) • 창틀 사춤 미장부는 필요한 경우에 한해 최대한 얇게 퍼티 후 샌딩, 이색감 없도록 조색 • 코팅은 가급적 얇게 밀착 시공 — 두꺼운 코팅은 절대 금물로 명시 (자연스러움을 해친다는 판단) • 실내는 아이보리톤 조색으로 따뜻한 느낌, 외부·진출입로는 라이트그레이로 깔끔한 느낌을 구분 적용",
    "method": "1. 벽면 글자, 컵자국 등을 샌딩으로 제거 2. 손상이 심한 구간만 선별적으로 전면 퍼티 (가급적 최소화) 3. 창틀 주변 사춤 미장부는 필요시에만 얇게 퍼티 후 샌딩, 조색으로 이색감 제거 4. 퍼티·패칭·뿜칠 전부 콘채로 색상 조합하여 가볍게 시공 5. 실내는 아이보리톤, 외부/진출입로는 라이트그레이로 구분 조색 6. 코팅은 얇게 밀착 시공 (두껍게 하지 않음)",
    "result": "• 벽면의 글자, 컵자국 등 흠결이 정리됨 • 통일감 있는 무채색 벽면으로 안정감 형성 • 시공을 한듯 안한듯한 자연스러운 표면질감과 균일한 색상 확보",
    "representative_image": "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/representative.jpg",
    "before_images": [],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/after-01.jpg",
      "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/after-02.jpg",
      "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/after-03.jpg",
      "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/after-04.jpg",
      "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/after-05.jpg",
      "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/after-06.jpg",
      "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/after-07.jpg",
      "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/after-08.jpg",
      "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/after-09.jpg",
      "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/after-10.jpg",
      "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/after-11.jpg",
      "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/after-12.jpg",
      "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/after-13.jpg",
      "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/after-14.jpg",
      "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/after-15.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/representative.jpg",
    "after": "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/after-01.jpg",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-017-exposed-concrete-jeju-interior-wall-patching-thin-coating/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-015-exposed-concrete-entrance-lobby-ivory-lightgray-blend",
    "source": "obsidian",
    "case_no": "015",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 015.md",
    "draft_file": "Wiki/홈페이지/발행대기/exposed-concrete-entrance-lobby-ivory-lightgray-blend.md",
    "review_required": true,
    "title": "주 출입구 현관 노출콘크리트 아이보리+라이트그레이 혼합 콘채 시공",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "주 출입구 현관 벽체의 색상이 어지러운 노출콘크리트 면을 아이보리와 라이트그레이를 혼합한 콘채로 균일하게 정리한 사례.",
    "problem": "• 샌딩은 완료되어 표면질감은 양호하나 색상이 균일하지 않고 \"어지러운\" 상태 • 벽체마다 톤 차이가 있음 (일부 구간은 약간 어두운 톤) • 색상이 혼재된 벽면을 도장 느낌 없이 자연스럽게 정리하기 위해 콘채 시공 결정 • 구간별 톤 차이에 따라 라이트그레이:아이보리 배합 비율을 다르게 적용 (어두운 톤 구간은 라이트그레이+아이보리로 웜톤화)",
    "method": "1. 샌딩 완료된 면에 라이트그레이+아이보리 콘채를 교반하여 뿜칠 2. 구간별로 색상이 어지러운 정도, 톤 차이에 맞춰 배합 조정 3. 실내 구간은 아이보리 비중을 높여 웜톤으로 마감 구체적인 배합 비율 수치, 뿜칠 장비, 공정 소요시간 등은 본 노트에 명시되지 않음.",
    "result": "• 다양한 색상이 혼재된 느낌의 벽을 어느 정도 정리 • 시공 후 밝은색 톤으로 정돈됨 • 어두운 톤 구간은 콘채 배합으로 웜톤으로 전환됨",
    "representative_image": "assets/images/case-studies/case-015-exposed-concrete-entrance-lobby-ivory-lightgray-blend/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-015-exposed-concrete-entrance-lobby-ivory-lightgray-blend/before-01.jpg",
      "assets/images/case-studies/case-015-exposed-concrete-entrance-lobby-ivory-lightgray-blend/before-02.jpg",
      "assets/images/case-studies/case-015-exposed-concrete-entrance-lobby-ivory-lightgray-blend/before-03.jpg",
      "assets/images/case-studies/case-015-exposed-concrete-entrance-lobby-ivory-lightgray-blend/before-04.jpg",
      "assets/images/case-studies/case-015-exposed-concrete-entrance-lobby-ivory-lightgray-blend/before-05.jpg",
      "assets/images/case-studies/case-015-exposed-concrete-entrance-lobby-ivory-lightgray-blend/before-06.jpg"
    ],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-015-exposed-concrete-entrance-lobby-ivory-lightgray-blend/after-01.jpg",
      "assets/images/case-studies/case-015-exposed-concrete-entrance-lobby-ivory-lightgray-blend/after-02.jpg",
      "assets/images/case-studies/case-015-exposed-concrete-entrance-lobby-ivory-lightgray-blend/after-03.jpg",
      "assets/images/case-studies/case-015-exposed-concrete-entrance-lobby-ivory-lightgray-blend/after-04.jpg",
      "assets/images/case-studies/case-015-exposed-concrete-entrance-lobby-ivory-lightgray-blend/after-05.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-015-exposed-concrete-entrance-lobby-ivory-lightgray-blend/representative.jpg",
    "after": "assets/images/case-studies/case-015-exposed-concrete-entrance-lobby-ivory-lightgray-blend/after-01.jpg",
    "before": "assets/images/case-studies/case-015-exposed-concrete-entrance-lobby-ivory-lightgray-blend/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-015-exposed-concrete-entrance-lobby-ivory-lightgray-blend/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-014-exposed-concrete-slab-stain-repair-right-lower-section",
    "source": "obsidian",
    "case_no": "014",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 014.md",
    "draft_file": "Wiki/홈페이지/발행대기/exposed-concrete-slab-stain-repair-right-lower-section.md",
    "review_required": true,
    "title": "준공 전 오염된 노출콘크리트 슬래브 콘채 면보수 (부분 비교 시공)",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "준공 전부터 오염이 진행된 노출콘크리트 천장/슬래브 면을 콘채로 부분 비교 시공한 사례. 우측 슬래브 하단만 시공하여 시공전후 색상차를 비교.",
    "problem": "• 준공 전인데도 노출콘크리트 면 오염이 이미 진행 중 • 현장관리자도 오염 진행을 막기 어려운 상태로 언급됨 • 견출이나 수성페인트 마감도 대안으로 언급되나 채택하지 않음 • 콘크리트 슬래브(천장) 부분은 견출보다 손쉬운 방법으로 보수 가능하다고 판단 • 굳이 깔끔하게 샌딩하지 않고 콘채를 뿌리는 것만으로도 오염부 정돈, 색상 맞춤, 추가 오염 예방이 가능하다고 설명 • 추가 오염 예방을 위해서는 코팅이 필수라는 판단 • 외벽이 노출콘크리트 마감이 아니어도 토목/건축구조물에서 마감 없는 콘크리트 노출부가 많고, 오염에 취약하다는 배경 설명",
    "method": "• 구체적 배합비, 뿜칠 장비, 공정 순서 등은 본 노트에 명시되어 있지 않음 • \"콘채시공과 콘채코팅으로 해결\"한다는 언급만 있고 세부 단계 기술 없음 • 비교를 위해 슬래브 우측 하단 부분만 시공하고 좌측은 시공 전 상태로 남김",
    "result": "• 좌측(시공전)과 우측(시공후) 비교 사진으로 색상 차이 확인 가능 • \"샌딩없이 콘크리트의 원형 색감을 찾기는 어렵지만, 오염부의 콘채시공만으로도 고민을 해결할 수 있다\"는 결론",
    "representative_image": "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/before-01.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/before-02.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/before-03.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/before-04.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/before-05.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/before-06.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/before-07.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/before-08.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/before-09.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/before-10.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/before-11.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/before-12.jpg"
    ],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/after-01.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/after-02.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/after-03.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/after-04.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/after-05.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/after-06.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/after-07.jpg",
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/after-08.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/representative.jpg",
    "after": "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/after-01.jpg",
    "before": "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-014-exposed-concrete-slab-stain-repair-right-lower-section/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-013-exposed-concrete-stain-repair-before-after",
    "source": "obsidian",
    "case_no": "013",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 013.md",
    "draft_file": "Wiki/홈페이지/발행대기/exposed-concrete-stain-repair-before-after.md",
    "review_required": true,
    "title": "오염된 노출콘크리트 콘채 면보수 (시공전후 비교)",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "오염된 노출콘크리트 면을 콘채로 복원한 면보수 사례. 5개 구간의 시공전/시공후 사진 비교 기록.",
    "problem": "• 노출콘크리트 면이 오염된 상태 • 샌딩만으로는 오염이 모두 해결되지 않음 (원문: \"샌딩도 무지하게 해야 하지만 샌딩으로 모두 해결되지 않습니다\") • 페인트 도장은 원치 않음 — 콘크리트 원래의 자연스러움을 유지하고자 하는 요구 • 이 경우 콘채 시공을 대안으로 고려/적용 • 콘채는 무기질 초미세분말로, 콘크리트 질감을 살리기 위한 재료로 소개됨 • 목표: \"도장느낌 없는\" 자연스러운 노출콘크리트 마감",
    "method": "• 구체적 배합비/공정 단계는 본 노트에 명시되어 있지 않음 (다른 사례 노트에서 별도로 다룸) • \"자연스러운 노출콘크리트를 위해 수많은 시간과 다양한 복원기술을 동원\"한다는 언급만 있음",
    "result": "• 시공 후 육안상 \"시공을 한듯 안한듯\" 자연스러운 마감으로 완료 • 시공전후 비교 사진으로만 차이를 명확히 확인 가능하다고 기록됨 • 자연스러움 유지 + 도장 느낌 없는 노출콘크리트 마감 결과 달성",
    "representative_image": "assets/images/case-studies/case-013-exposed-concrete-stain-repair-before-after/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-013-exposed-concrete-stain-repair-before-after/before-01.jpg",
      "assets/images/case-studies/case-013-exposed-concrete-stain-repair-before-after/before-02.jpg",
      "assets/images/case-studies/case-013-exposed-concrete-stain-repair-before-after/before-03.jpg",
      "assets/images/case-studies/case-013-exposed-concrete-stain-repair-before-after/before-04.jpg",
      "assets/images/case-studies/case-013-exposed-concrete-stain-repair-before-after/before-05.jpg"
    ],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-013-exposed-concrete-stain-repair-before-after/after-01.jpg",
      "assets/images/case-studies/case-013-exposed-concrete-stain-repair-before-after/after-02.jpg",
      "assets/images/case-studies/case-013-exposed-concrete-stain-repair-before-after/after-03.jpg",
      "assets/images/case-studies/case-013-exposed-concrete-stain-repair-before-after/after-04.jpg",
      "assets/images/case-studies/case-013-exposed-concrete-stain-repair-before-after/after-05.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-013-exposed-concrete-stain-repair-before-after/representative.jpg",
    "after": "assets/images/case-studies/case-013-exposed-concrete-stain-repair-before-after/after-01.jpg",
    "before": "assets/images/case-studies/case-013-exposed-concrete-stain-repair-before-after/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-013-exposed-concrete-stain-repair-before-after/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-012-exposed-concrete-sanding-grit-process-coating",
    "source": "obsidian",
    "case_no": "012",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 012.md",
    "draft_file": "Wiki/홈페이지/발행대기/exposed-concrete-sanding-grit-process-coating.md",
    "review_required": false,
    "title": "노출콘크리트 샌딩 단계별 공정 및 콘채 코팅 시공사례",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "노출콘크리트 벽면 정리부터 오염도별 샌딩 방수, 콘채 시공, 코팅제 마감까지 전 공정을 순서대로 기록한 시공사례.",
    "problem": "• 정리 전 콘크리트 벽면에 타이, 못, 반생 등 거푸집 부속재 잔존 • 곰보(재료분리)나 균열 등 하자가 있는 상태 • 오염도에 따라 표면 상태가 다른 여러 부위 존재 • 오염 정도와 마감 목표에 따라 샌딩 방수를 세분화하여 선택해야 한다는 기술적 판단 - 오염부 심한 부위: #40방, #60방 - 보통 부위: #100방, #120방 - 부드러운 마감: #180방, #360방",
    "method": "1. 타이, 못, 반생 제거 2. 곰보땜빵, 균열보수 3. 오염도별 샌딩작업 (#40~#360방 중 상태에 맞게 선택) 4. 그라인딩 및 샌딩 완료 후 콘채 시공 전 상태 점검 5. 콘채시공 — 에어 컴프레서 사용 (기본 3.5마력, 추천 5.5마력), 노즐팁 2.5mm 6. 콘채시공 후 코팅제 교반 7. 코팅제 도포",
    "result": "• 자연스러운 유로폼 노출콘크리트 마감 완성 • 최종 마감 사진 다수 첨부(공정 후 벽면 상태)",
    "representative_image": "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/representative.jpg",
    "before_images": [],
    "process_images": [
      "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/process-01.jpg",
      "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/process-02.jpg",
      "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/process-03.jpg",
      "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/process-04.jpg",
      "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/process-05.jpg",
      "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/process-06.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/after-01.jpg",
      "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/after-02.jpg",
      "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/after-03.jpg",
      "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/after-04.jpg",
      "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/after-05.jpg",
      "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/after-06.jpg",
      "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/after-07.jpg",
      "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/after-08.jpg",
      "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/after-09.jpg",
      "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/after-10.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/representative.jpg",
    "after": "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/after-01.jpg",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-012-exposed-concrete-sanding-grit-process-coating/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-011-euroform-joint-line-restoration-process",
    "source": "obsidian",
    "case_no": "011",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 011.md",
    "draft_file": "Wiki/홈페이지/발행대기/euroform-joint-line-restoration-process.md",
    "review_required": false,
    "title": "유로폼 노출콘크리트 줄눈복원 시공사례",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "벽면처리·땜빵 과정에서 사라진 유로폼 노출콘크리트 줄눈을 콘채와 수공구로 복원한 시공사례. 배합, 프라이머, 줄눈 폭, 샌딩 단계까지 전 공정 기록.",
    "problem": "• 벽면처리 또는 땜빵 과정에서 유로폼 줄눈이 사라진 상태 • 기존 줄눈도 그라인딩·샌딩 과정에서 절반 이상 사라진 상태 • 주요 부위나 공용구간 등 라인이 중요한 부위는 줄눈을 살릴 필요가 있다고 판단됨 • 유로폼 노출콘크리트는 줄눈이 핵심 요소이므로 사라진 줄눈의 복원이 필요하다고 판단 • 새로 만든 줄눈은 처음에는 주변부와 이질감이 있어, 다시 샌딩으로 70~80%를 제거해야 주변부와 자연스럽게 어우러진다는 기술적 판단이 핵심",
    "method": "1. 재료: 콘채 라이트그레이와 아이보리를 반반(1:1) 교반하여 핸디퍼티 정도의 점도로 준비 2. 마스킹테이프와 두께가 있는 테이프로 줄눈 폭(18mm)을 설정 3. 수성프라이머로 시공부위 도포 후 대기 (시간이 없을 경우 열풍건조) 4. 별도 제작한 수공구로 줄눈을 그림 — 줄눈은 3선이 나오도록 시공 5. 줄눈시공 직후 건조 후 샌딩 진행 — 최소 180방 이상 샌드페이퍼 사용 (그 이하 방수는 줄눈이 날아감) 6. 처음에는 저속, 차츰 고속으로 샌딩하여 기시공된 줄눈의 70~80%를 다시 제거 7. 주변부와 이질감이 없는 수준까지 반복 조정",
    "result": "• 줄눈복원 완료 후 주변부와의 이질감이 없는 수준으로 마무리 • 원문 표현: \"미션 클리어\"로 시공 결과 만족도를 표현",
    "representative_image": "assets/images/case-studies/case-011-euroform-joint-line-restoration-process/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-011-euroform-joint-line-restoration-process/before-01.jpg",
      "assets/images/case-studies/case-011-euroform-joint-line-restoration-process/before-02.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-011-euroform-joint-line-restoration-process/process-01.jpg",
      "assets/images/case-studies/case-011-euroform-joint-line-restoration-process/process-02.jpg",
      "assets/images/case-studies/case-011-euroform-joint-line-restoration-process/process-03.jpg",
      "assets/images/case-studies/case-011-euroform-joint-line-restoration-process/process-04.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-011-euroform-joint-line-restoration-process/after-01.jpg",
      "assets/images/case-studies/case-011-euroform-joint-line-restoration-process/after-02.jpg",
      "assets/images/case-studies/case-011-euroform-joint-line-restoration-process/after-03.jpg",
      "assets/images/case-studies/case-011-euroform-joint-line-restoration-process/after-04.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-011-euroform-joint-line-restoration-process/representative.jpg",
    "after": "assets/images/case-studies/case-011-euroform-joint-line-restoration-process/after-01.jpg",
    "before": "assets/images/case-studies/case-011-euroform-joint-line-restoration-process/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-011-euroform-joint-line-restoration-process/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-010-exposed-concrete-restoration-marketing-overview",
    "source": "obsidian",
    "case_no": "010",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 010.md",
    "draft_file": "Wiki/홈페이지/발행대기/exposed-concrete-restoration-marketing-overview.md",
    "review_required": true,
    "title": "자연스러운 노출콘크리트 복원 소개 및 시공사례",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "노출콘크리트 복원 실패사례 경계와 콘채 수묵화 스프레이 기법 소개, 다수의 시공 참고사진을 포함한 홍보성 게시물.",
    "problem": "원문에 명시되지 않음 (일반론적 서술 위주로, 특정 현장의 시공 전 상태에 대한 구체적 기술 없음) • \"바르기만 하면 된다\", \"간단한 미장만으로 된다\"는 식의 과장 광고를 경계 • 오리지널 감성을 만들려면 표면질감과 색감을 모두 만족해야 한다고 주장 • 노후된 노출콘크리트 구조물 소유자/관리자가 답을 찾지 못해 회색 페인트칠로 덮어버리는 경우가 많다는 문제의식 제시",
    "method": "• 콘크리트 리페어 기술, 표면조건별 샌딩 기술, 색조작업(콘채), 분사기술, 코팅막 형성 등이 필요하다고 개괄적으로 언급되나 구체적 수치나 절차는 본 노트에 제시되지 않음 • 콘채를 이용한 \"수묵화 스프레이기법\"과 얇은 막의 코팅기술을 결합하여 오리지널 콘크리트벽과 가장 흡사한 노출콘크리트면을 구현한다고 서술 (세부 공정은 별도 노트 009 참고)",
    "result": "• 처음 본 사람은 시공 여부를 구분하기 어려울 정도의 자연스러운 마감을 목표로 함 • 참고 유튜브 영상 링크 제공: https://youtu.be/Tymb2ut6oKc , https://youtu.be/GEkKL9UNiRg • 다수의 시공사례 참조사진 첨부 (사진별 구체적 설명 텍스트는 없음)",
    "representative_image": "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/representative.jpg",
    "before_images": [],
    "process_images": [
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/process-01.jpg",
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/process-02.jpg",
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/process-03.jpg",
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/process-04.jpg",
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/process-05.jpg",
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/process-06.jpg",
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/process-07.jpg",
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/process-08.jpg",
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/process-09.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/after-01.jpg",
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/after-02.jpg",
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/after-03.jpg",
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/representative.jpg",
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/after-05.jpg",
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/after-06.jpg",
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/after-07.jpg",
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/after-08.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/representative.jpg",
    "after": "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/after-01.jpg",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-010-exposed-concrete-restoration-marketing-overview/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-009-conche-wash-spray-technique-guide",
    "source": "obsidian",
    "case_no": "009",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 009.md",
    "draft_file": "Wiki/홈페이지/발행대기/conche-wash-spray-technique-guide.md",
    "review_required": false,
    "title": "콘채 워시 스프레이 기법 시공 가이드",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "콘채를 저압 분사로 얇게 도포해 수묵화 같은 농담 표현을 만드는 \"워시 스프레이\" 기법의 재료, 장비 세팅, 시공 순서, 주의사항을 정리한 기술 가이드.",
    "problem": "원문에 명시되지 않음 (기법 소개 중심으로, 특정 현장의 시공 전 상태는 별도로 서술되지 않음) • \"덮는 것이 아니라 스며들게 한다\"는 원칙 하에 짙고 옅은 농담의 자연스러운 변화를 표현하는 것이 목표 • 수성프라이머를 혼합하는 이유는 단순 희석이 아닌 접착력 보강 목적이라고 명시",
    "method": "1. 사용재료: 콘채, 콘채수성코팅제, 콘채 방수코팅제 (콘채는 라이트그레이:아이보리 1:1 배합 추천) 2. 장비 세팅: 에어컴프레서 압력 유지, 스프레이건 노즐 2.0mm 이상, 도료 점도는 콘채를 물과 1:4로 희석 후 프라이머 10% 첨가하여 교반, 분사거리 20~30cm 유지, 스프레이 패턴 10인치 분사폭 3. 1차 분사: 넓게 겹치면서 얇게 1회 분사, 스며들 듯 분사하여 자연스러운 농담 형성 4. 겹침 효과: 1회 시공이지만 겹침 분사로 2회 분사 효과 발생 5. 부분 보정: 이색지거나 얇은 부위만 선택적으로 추가 분사 6. 건조: 자연 건조 10~20분 7. 마감: 콘채 무광 수성 방수 코팅제를 매우 얇게 도포하여 보호 마감",
    "result": "• 반투명하게 스며든 깊이감 있는 콘크리트 질감 표현 • 수묵화처럼 은은한 농담 표현 (원문 표기: \"숙묵화\"는 \"수묵화\"의 오탈자로 추정) • 덮은 느낌이 아닌 \"살아 숨쉬는 공간\"으로 묘사되는 완성 이미지 제시",
    "representative_image": "assets/images/case-studies/case-009-conche-wash-spray-technique-guide/representative.jpg",
    "before_images": [],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-009-conche-wash-spray-technique-guide/after-01.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-009-conche-wash-spray-technique-guide/representative.jpg",
    "after": "assets/images/case-studies/case-009-conche-wash-spray-technique-guide/after-01.jpg",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-009-conche-wash-spray-technique-guide/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-008-concrete-repair-dilution-ratio-comparison",
    "source": "obsidian",
    "case_no": "008",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 008.md",
    "draft_file": "Wiki/홈페이지/발행대기/concrete-repair-dilution-ratio-comparison.md",
    "review_required": true,
    "title": "노출콘크리트 리페어 콘채 희석비율 비교 사례",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "노출콘크리트 색조작업 시 콘채 희석비율(1:3~1:5)에 따른 표면 색감·질감 차이를 비교 설명하는 기술 해설 게시물.",
    "problem": "• 거푸집 해체 후 타이·핀·반생·못 등을 제거하고 표면을 정리한 상태에서 시간 경과에 따라 표면 오염이 발생 • 원형 그대로의 콘크리트 벽체를 유지하기 어려운 현실 언급 • 타설 상태가 양호한 벽체와, 표면 상태가 좋지 않아 바탕처리에 많은 시간이 필요한 벽체 사례를 대비하여 소개 • 대부분 현장에서 노출콘크리트 면마감에 대한 이해도가 부족하여 공사비가 부족하게 책정되는 경향이 있다고 지적 • 게링(그라인더 작업)이나 샌딩 없이 콘채만 묽게 뿌려도 색조작업 효과가 있음을 확인 • 물조절 실패 시 도장느낌이 과도하게 날 수 있다는 점을 주의사항으로 제시 • 표면상태가 나쁜 벽체는 곰보땜빵, 균열보수, 그라인딩, 샌딩 등 별도의 바탕처리가 반드시 필요하며 콘채만으로는 해결되지 않는다고 명시",
    "method": "• 콘채를 물과 1:4~1:5 비율로 희석하여 가볍게 뿜칠(색조작업 목적) • 콘채 비율을 높인 배합: 물과 1:3 비율 (더 진한 색조 표현) • 실내공간은 조명 효과로 인해 다소 진한 배합도 고품질로 보일 수 있다는 언급 • 표면상태가 나쁜 경우 두께 맞춤, 곰보땜빵, 균열보수, 그라인딩, 샌딩을 반복적으로 진행해야 한다는 원칙 제시",
    "result": "• 콘채 시공 및 코팅 완료 사진으로 마무리 • 색조작업 강도(1:3~1:5)에 따라 마감면의 색상·질감 차이가 뚜렷하게 나타남을 비교로 제시 • \"콘크리트 리페어의 기본은 최소한으로만 보수하고 원형의 느낌을 살리는 것\"이라는 원칙 강조",
    "representative_image": "assets/images/case-studies/case-008-concrete-repair-dilution-ratio-comparison/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-008-concrete-repair-dilution-ratio-comparison/before-01.jpg",
      "assets/images/case-studies/case-008-concrete-repair-dilution-ratio-comparison/before-02.jpg",
      "assets/images/case-studies/case-008-concrete-repair-dilution-ratio-comparison/before-03.png"
    ],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-008-concrete-repair-dilution-ratio-comparison/representative.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-008-concrete-repair-dilution-ratio-comparison/representative.jpg",
    "after": "assets/images/case-studies/case-008-concrete-repair-dilution-ratio-comparison/representative.jpg",
    "before": "assets/images/case-studies/case-008-concrete-repair-dilution-ratio-comparison/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-008-concrete-repair-dilution-ratio-comparison/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-007-conche-pigment-paint-introduction",
    "source": "obsidian",
    "case_no": "007",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 007.md",
    "draft_file": "Wiki/홈페이지/발행대기/conche-pigment-paint-introduction.md",
    "review_required": true,
    "title": "감성페인트 피그먼트 페인트 콘채 소개",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "노출콘크리트 감성을 표현하는 피그먼트 페인트 콘채의 개념과 특징을 소개하는 마케팅성 게시물.",
    "problem": "원문에 명시되지 않음 (특정 시공 현장 없음) • 피그먼트(고체 안료)는 염료와 달리 빛에 강하고 내구성이 뛰어나 색이 바래지 않는다는 자재 특성 소개 • 백시멘트와 혼합하여 에어리스나 롤러 등으로 시공 가능하다는 시공성 소개",
    "method": "원문에 명시되지 않음 (구체적 배합비, 공정 단계 없음. \"백시멘트와 혼합하여 에어리스나 로울러 등으로 시공\"한다는 개괄적 언급만 있음)",
    "result": "원문에 명시되지 않음 (특정 현장의 시공 결과가 아닌 일반적 제품 소개)",
    "representative_image": "assets/images/case-studies/case-007-conche-pigment-paint-introduction/representative.jpg",
    "before_images": [],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-007-conche-pigment-paint-introduction/after-01.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-007-conche-pigment-paint-introduction/representative.jpg",
    "after": "assets/images/case-studies/case-007-conche-pigment-paint-introduction/after-01.jpg",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-007-conche-pigment-paint-introduction/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-006-jeju-park-exterior-wall-restoration",
    "source": "obsidian",
    "case_no": "006",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 006.md",
    "draft_file": "Wiki/홈페이지/발행대기/jeju-park-exterior-wall-restoration.md",
    "review_required": false,
    "title": "제주 공원 노출콘크리트 외벽 노후 복원 시공사례",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "제주도 소재 공원의 노후·오염된 노출콘크리트 외벽을 콘채로 복원한 시공사례. 배합비, 프라이머 병행, 에어 컴프레서 시공 및 시공전후 비교를 기록.",
    "problem": "• 제주도 공원의 노출콘크리트 외벽이 오염 및 노후된 상태 • 외벽 오염으로 인해 시설물, 부착물에 보양 처리가 필요한 상태 • 콘채는 미장/퍼티마감, 에어스프레이, 에어리스, 롤러, 붓 등 다양한 공법에 사용 가능한 재료로 소개됨 • 물에 프라이머를 섞으면 접착력이 좋아진다는 현장 판단에 따라 다수 시공자가 프라이머를 물에 섞어 사용 • 라이트그레이와 미들그레이가 외벽 면보수에 주로 사용되며, 라이트그레이와 아이보리를 1:1로 섞으면 더 빈티지한 색상 표현 가능",
    "method": "1. 외부 시설물 및 부착물 보양 2. 콘채 라이트그레이를 물과 1:3 비율로 교반 (필요 시 물에 프라이머 첨가) 3. 에어 컴프레서를 이용한 콘채 시공 4. 시공완료 후 코팅제 시공 (원문에서 필수 공정으로 강조됨)",
    "result": "• 오염되었던 외벽이 콘채 시공 후 깨끗한 외벽으로 마무리됨 • 여러 구간에서 시공전/시공후 비교 사진으로 개선 효과 확인 • 라이트그레이+아이보리 배합으로 에어스프레이 시공한 참고 영상 링크 포함 (https://youtu.be/Q05sT1s3ovs, https://youtube.com/shorts/tX1W8lxVm4U)",
    "representative_image": "assets/images/case-studies/case-006-jeju-park-exterior-wall-restoration/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-006-jeju-park-exterior-wall-restoration/before-01.jpg",
      "assets/images/case-studies/case-006-jeju-park-exterior-wall-restoration/before-02.jpg",
      "assets/images/case-studies/case-006-jeju-park-exterior-wall-restoration/before-03.jpg",
      "assets/images/case-studies/case-006-jeju-park-exterior-wall-restoration/before-04.jpg",
      "assets/images/case-studies/case-006-jeju-park-exterior-wall-restoration/before-05.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-006-jeju-park-exterior-wall-restoration/process-01.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-006-jeju-park-exterior-wall-restoration/after-01.jpg",
      "assets/images/case-studies/case-006-jeju-park-exterior-wall-restoration/after-02.jpg",
      "assets/images/case-studies/case-006-jeju-park-exterior-wall-restoration/after-03.jpg",
      "assets/images/case-studies/case-006-jeju-park-exterior-wall-restoration/after-04.jpg",
      "assets/images/case-studies/case-006-jeju-park-exterior-wall-restoration/after-05.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-006-jeju-park-exterior-wall-restoration/representative.jpg",
    "after": "assets/images/case-studies/case-006-jeju-park-exterior-wall-restoration/after-01.jpg",
    "before": "assets/images/case-studies/case-006-jeju-park-exterior-wall-restoration/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-006-jeju-park-exterior-wall-restoration/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-005-conche-ivory-wall-coating-customer-case",
    "source": "obsidian",
    "case_no": "005",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 005.md",
    "draft_file": "Wiki/홈페이지/발행대기/conche-ivory-wall-coating-customer-case.md",
    "review_required": true,
    "title": "콘채 아이보리 코팅제 벽체도장 고객 시공사례",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "고객이 직접 촬영해 보내온 콘채 아이보리 + 코팅제 교반 벽체도장 시공사례 소개 및 제품 판매 링크 안내.",
    "problem": "원문에 명시되지 않음 원문에 명시되지 않음 (구체적 기술적 판단 근거나 문제 상황 서술 없음)",
    "method": "• 콘채 아이보리와 코팅제를 교반하여 벽체도장 시공 • 구체적 배합비, 장비, 공정 단계는 본 노트에 명시되지 않음",
    "result": "• 벽체 느낌이 좋다는 고객 평가로 마무리 • 시공이 편리하다는 콘채 아이보리 제품의 특성 소개",
    "representative_image": "assets/images/case-studies/case-005-conche-ivory-wall-coating-customer-case/representative.jpg",
    "before_images": [],
    "process_images": [
      "assets/images/case-studies/case-005-conche-ivory-wall-coating-customer-case/process-01.jpg",
      "assets/images/case-studies/case-005-conche-ivory-wall-coating-customer-case/process-02.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-005-conche-ivory-wall-coating-customer-case/after-01.jpg",
      "assets/images/case-studies/case-005-conche-ivory-wall-coating-customer-case/after-02.jpg",
      "assets/images/case-studies/case-005-conche-ivory-wall-coating-customer-case/after-03.jpg",
      "assets/images/case-studies/case-005-conche-ivory-wall-coating-customer-case/after-04.jpg",
      "assets/images/case-studies/case-005-conche-ivory-wall-coating-customer-case/after-05.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-005-conche-ivory-wall-coating-customer-case/representative.jpg",
    "after": "assets/images/case-studies/case-005-conche-ivory-wall-coating-customer-case/after-01.jpg",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-005-conche-ivory-wall-coating-customer-case/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-004-jeju-aewol-conche-delivery-case",
    "source": "obsidian",
    "case_no": "004",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 004.md",
    "draft_file": "Wiki/홈페이지/발행대기/jeju-aewol-conche-delivery-case.md",
    "review_required": true,
    "title": "제주 애월현장 콘채 납품 및 배합 사례",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "제주 애월 현장 및 제주도 기념품샵 콘채 납품 사례. 콘채·물·코팅제 1:1:1 배합비를 기록한 짧은 소개성 게시물.",
    "problem": "원문에 명시되지 않음 (구체적 시공 전 벽체 상태 서술 없음) • 건축주가 콘채와 코팅제를 함께 섞어 교반하는 방식이 가장 좋은 결과를 낸다고 판단 • 일체화된 색조와 깔끔한 마무리를 위한 배합 비율을 도출",
    "method": "• 콘채 : 물 : 코팅제 = 1 : 1 : 1 비율로 혼합 • 3분간 교반",
    "result": "• 유로폼 노출콘크리트와 콘채 아이보리 조합으로 빈티지한 느낌 표현 (제주도 기념품샵 사례, 원문 시점 기준 작업 미완료 상태로 기록됨) • 애월현장은 소량 납품 건으로, 결과 사진 등 구체적 최종 결과는 본 노트에 기록되지 않음",
    "representative_image": "assets/images/case-studies/case-004-jeju-aewol-conche-delivery-case/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-004-jeju-aewol-conche-delivery-case/before-01.jpg"
    ],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-004-jeju-aewol-conche-delivery-case/after-01.jpg",
      "assets/images/case-studies/case-004-jeju-aewol-conche-delivery-case/after-02.jpg",
      "assets/images/case-studies/case-004-jeju-aewol-conche-delivery-case/after-03.jpg",
      "assets/images/case-studies/case-004-jeju-aewol-conche-delivery-case/after-04.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-004-jeju-aewol-conche-delivery-case/representative.jpg",
    "after": "assets/images/case-studies/case-004-jeju-aewol-conche-delivery-case/after-01.jpg",
    "before": "assets/images/case-studies/case-004-jeju-aewol-conche-delivery-case/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-004-jeju-aewol-conche-delivery-case/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-002-office-corridor-concrete-finish-over-paint",
    "source": "obsidian",
    "case_no": "002",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 002.md",
    "draft_file": "Wiki/홈페이지/발행대기/office-corridor-concrete-finish-over-paint.md",
    "review_required": false,
    "title": "사무실 복도 수성페인트 위 콘채 노출콘크리트 마감 시공",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "기존 수성페인트 벽체 위에 콘채를 롤러로 2회 시공하여 노출콘크리트 느낌으로 전환한 사무실 복도 시공사례. 배합비와 무취 시공 특성을 기록.",
    "problem": "• 기존 벽체는 수성페인트 마감 상태 • 결로부위가 존재하여 정리 작업 필요 • 깨끗하게 사용했지만 수성페인트 특유의 저렴한 느낌이 있었다고 서술됨 • 벽면의 액자 등 부착물은 보양 처리 대상 • 수성페인트의 저렴한 느낌을 개선하기 위해 콘채 시공을 결정 • 콘채 1회 시공만으로는 색이 잘 나오지 않아 2회 도포가 필요하다는 판단 • 롤러 시공 시 콘채와 물 비율은 1:1로 교반",
    "method": "1. 결로부위 정리 2. 액자 등 부착물 보양 3. 액자 주변은 붓으로 시공 4. 콘채와 물을 1:1 비율로 믹서 교반, 롤러로 시공 5. 1회 시공 후 기존 수성페인트 바탕면이 살짝 비치는 상태 확인 6. 콘채 아이보리 색상으로 2회 시공 진행",
    "result": "• 아이보리 색상으로 2회 시공 후 복도가 다소 어두워 색이 뚜렷하게 표현되지는 않았으나 전반적으로 만족스러운 느낌으로 마감 • 살짝 거칠면서 빈티지한 질감 표현 • 시공 시 페인트 냄새가 전혀 나지 않아 창문을 닫고도 시공 가능한 수준이라고 기록됨 (양생을 위해 실제로는 창문을 열고 진행)",
    "representative_image": "assets/images/case-studies/case-002-office-corridor-concrete-finish-over-paint/representative.jpg",
    "before_images": [
      "assets/images/case-studies/case-002-office-corridor-concrete-finish-over-paint/before-01.jpg",
      "assets/images/case-studies/case-002-office-corridor-concrete-finish-over-paint/before-02.jpg",
      "assets/images/case-studies/case-002-office-corridor-concrete-finish-over-paint/before-03.jpg",
      "assets/images/case-studies/case-002-office-corridor-concrete-finish-over-paint/before-04.jpg"
    ],
    "process_images": [
      "assets/images/case-studies/case-002-office-corridor-concrete-finish-over-paint/process-01.jpg",
      "assets/images/case-studies/case-002-office-corridor-concrete-finish-over-paint/process-02.jpg",
      "assets/images/case-studies/case-002-office-corridor-concrete-finish-over-paint/process-03.jpg",
      "assets/images/case-studies/case-002-office-corridor-concrete-finish-over-paint/process-04.jpg"
    ],
    "after_images": [
      "assets/images/case-studies/case-002-office-corridor-concrete-finish-over-paint/after-01.jpg",
      "assets/images/case-studies/case-002-office-corridor-concrete-finish-over-paint/after-02.jpg",
      "assets/images/case-studies/case-002-office-corridor-concrete-finish-over-paint/representative.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-002-office-corridor-concrete-finish-over-paint/representative.jpg",
    "after": "assets/images/case-studies/case-002-office-corridor-concrete-finish-over-paint/after-01.jpg",
    "before": "assets/images/case-studies/case-002-office-corridor-concrete-finish-over-paint/before-01.jpg",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-002-office-corridor-concrete-finish-over-paint/representative.jpg"
    ]
  },
  {
    "id": "obsidian-case-001-concrete-vintage-finish-interior-showcase",
    "source": "obsidian",
    "case_no": "001",
    "source_note": "사이트원본/01.1 노출콘기술/노출콘크리트 시공기술사례 - 001.md",
    "draft_file": "Wiki/홈페이지/발행대기/concrete-vintage-finish-interior-showcase.md",
    "review_required": true,
    "title": "콘채 노출콘크리트 내부작업 색조 통일 시공사례",
    "location": "",
    "building": "",
    "category": "노출콘크리트",
    "date": "",
    "period": "",
    "summary": "유로폼 노출콘크리트 내부 면마감을 콘채로 시공한 사례. 색조 통일과 콘크리트 질감 유지 결과를 중심으로 소개.",
    "problem": "원문에 명시되지 않음 (시공 전 면 상태에 대한 구체적 서술 없음) • 색조의 통일성을 유지하면서 콘크리트의 빈티지 느낌을 살리는 것이 목표로 언급됨 • \"너무 평탄하면 오히려 자연스러움을 느낄 수 없다\"는 판단하에 약간 거친 느낌을 그대로 살림",
    "method": "원문에 명시되지 않음 (배합비, 장비, 공정 순서 등 구체적 시공 방법 미기재. DIY 셀프시공이 가능하며 시공방법은 유튜브 검색을 참고하라는 안내만 있음)",
    "result": "• 유로폼 노출콘크리트 면마감으로 콘채 작업 시 도장느낌이 거의 없음 • 색조의 통일성 유지 및 콘크리트의 빈티지 느낌 표현 • 누가 보아도 색조작업을 한 느낌이 없다는 평가 • 물을 섞어 쓰는 자재 특성상 면적당 자재비가 저렴하다는 언급",
    "representative_image": "assets/images/case-studies/case-001-concrete-vintage-finish-interior-showcase/representative.jpg",
    "before_images": [],
    "process_images": [],
    "after_images": [
      "assets/images/case-studies/case-001-concrete-vintage-finish-interior-showcase/after-01.jpg",
      "assets/images/case-studies/case-001-concrete-vintage-finish-interior-showcase/after-02.jpg",
      "assets/images/case-studies/case-001-concrete-vintage-finish-interior-showcase/after-03.jpg",
      "assets/images/case-studies/case-001-concrete-vintage-finish-interior-showcase/after-04.jpg",
      "assets/images/case-studies/case-001-concrete-vintage-finish-interior-showcase/after-05.jpg"
    ],
    "thumbnail": "assets/images/case-studies/case-001-concrete-vintage-finish-interior-showcase/representative.jpg",
    "after": "assets/images/case-studies/case-001-concrete-vintage-finish-interior-showcase/after-01.jpg",
    "before": "",
    "images": [],
    "featured": false,
    "representative_images": [
      "assets/images/case-studies/case-001-concrete-vintage-finish-interior-showcase/representative.jpg"
    ]
  }
];
