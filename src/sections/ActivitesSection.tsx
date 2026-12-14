const ActivitiesSection = () => {
  const activities = [
    {
      title: "스타트업 시제품 제작",
      role: "학습 습관 관리 스마트 데스크 펫 기획",
      project: "Study Mochi | 스터디 모찌",
      description:
        "AI 기반 자세 교정 및 학습 습관 관리 스마트 데스크 펫을 기획하여, 시제품 제작 지원금 300만 원을 확보했습니다.",
      period: "2026.10",
    },
    {
      title: "구름",
      role: "사업1팀 인턴",
      period: "2026.08",
      description:
        "React와 TypeScript 기반으로 업무 시스템의 프론트엔드 분리, 권한별 화면 및 통합 조회 기능 개발에 참여했습니다. 대관 시스템 개선과 KHP 랜딩페이지 개발을 진행하고, PptxGenJS를 활용한 PPT 자동화 PoC를 수행했습니다.",
    },
    {
      title: "Snorose",
      role: "Frontend Developer · Editor / Migration TF",
      period: "2026.02 - Present",
      description:
        "약 3만 5천명 이상의 실사용자가 있는 교내 커뮤니티 서비스의 프론트엔드 개발과 운영에 참여하고 있습니다. 기존 게시글의 서식과 콘텐츠 표시 문제를 개선하기 위해 Tiptap 에디터 도입을 진행했으며, QA와 운영 중 오류 수정, UI 개선을 담당하고 있습니다.",
    },
    {
      title: "UMC",
      role: "9기 Web 챌린저 → 10기 Web 파트장 → 11기 숙명여대 지부 회장",
      period: "2025.09 - Present",
      description:
        "웹 개발 학습과 팀 프로젝트를 시작으로 Web 파트장과 지부 회장을 맡으며 활동 범위를 넓혔습니다. GitHub 협업 규칙과 PR 리뷰를 통해 개발 과정을 정리하고, 스터디와 프로젝트 진행을 지원하며 지부 운영을 담당하고 있습니다.",
    },
    {
      title: "LOW-AI CODE CHALLENGE",
      role: "운영진 · 개발 피드백 담당",
      period: "2026.05 - 2026.07",
      description:
        "Snorose, Upstage, 소프트웨어중심사업단이 공동 주최하는 AI 코딩 대회 운영에 참여했습니다. 참가자의 개발 과정에서 발생하는 문제에 피드백을 제공하고, 원활한 대회 진행을 지원하고 있습니다.",
    },
    {
      title: "GPM",
      role: "기획부 · 유학생 버디",
      period: "2026.02 - Present",
      description:
        "교내 리더십그룹의 기획부로서 외국인 유학생 대상 행사 기획과 운영을 지원하고 있습니다. 유학생 버디로 활동하며 학교생활 적응과 교류를 돕고 있습니다.",
    },
    {
      title: "SOLUX",
      role: "Frontend Developer",
      period: "2025.03 - 2026.02",
      description:
        "교내 프로그래밍 중앙동아리에서 UniTrip과 Actionary 등 팀 프로젝트의 프론트엔드 개발에 참여했습니다. 팀원들과 요구사항을 논의하고 기능을 구현하며 협업 개발 경험을 쌓았습니다.",
    },
    {
      title: "Rotaract",
      role: "부회장 등",
      period: "2023.03 - 2026.02",
      description:
        "정기 봉사와 봉사활동 기획에 참여하고, 부회장으로서 동아리 운영을 지원했습니다. 한국로슈진단과 함께 자궁경부암 인식 개선 캠페인을 기획·운영했으며, 장애 아동 학습 보조 등 지역사회 봉사를 이어왔습니다.",
    },
  ];

  return (
    <section
      id="activities"
      aria-labelledby="activities-heading"
      className="scroll-mt-24 bg-[#FDFCFA] px-6 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1100px]">
        {/* Label */}
        <p className="mb-6 text-lg font-bold tracking-[0.14em] text-[#4263EB]">
          ACTIVITIES
        </p>

        {/* Title */}
        <h2
          id="activities-heading"
          className="break-keep text-[30px] font-extrabold leading-[1.4] tracking-[-0.04em] text-[#252525] sm:text-[38px]"
        >
          함께 만들고,
          <br className="sm:hidden" /> 경험을 넓혀왔습니다.
        </h2>

        <p className="mt-4 max-w-[760px] break-keep text-base leading-8 text-[#686862] sm:text-lg">
          개발 커뮤니티와 팀 프로젝트, 봉사활동에서 쌓은 협업과 운영 경험입니다.
        </p>

        {/* Activity list */}
        <ol className="mt-12 border-t border-[#DDDFE5]">
          {activities.map((activity) => {
            const award = activity.role.includes("대상")
              ? "대상"
              : activity.description.includes("우수상")
                ? "우수상"
                : null;

            const ongoing = activity.period.includes("Present");

            return (
              <li
                key={activity.title}
                className="grid gap-4 border-b border-[#E5E7EC] py-8 sm:py-10 md:grid-cols-[170px_minmax(0,1fr)] md:gap-10"
              >
                {/* Period */}
                <div className="flex items-center gap-3 md:block">
                  <p className="text-lg font-medium tabular-nums text-[#77776F]">
                    {activity.period.replace("Present", "현재")}
                  </p>

                  {ongoing && (
                    <span className="inline-flex items-center gap-1.5 text-base font-medium text-[#4263EB] md:mt-3">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#4263EB]"
                      />
                      활동 중
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="break-keep text-xl font-bold leading-snug tracking-tight text-[#252525] sm:text-2xl">
                      {activity.title}
                    </h3>

                    {award && (
                      <span className="shrink-0 rounded-md bg-[#EDF1FF] px-2.5 py-1 text-xs font-semibold text-[#4263EB]">
                        {award}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 break-keep text-base font-semibold leading-6 text-[#4263EB] sm:text-base">
                    {activity.role}
                  </p>

                  <p className="mt-4 max-w-[760px] break-keep text-base leading-8 text-[#686862]">
                    {activity.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default ActivitiesSection;
