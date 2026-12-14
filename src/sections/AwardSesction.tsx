const AwardsSection = () => {
  const awards = [
    {
      title: "2026 SW MVP 경진대회",
      prize: "대상",
      project: "CashFlow Mate",
      description:
        "소상공인 현금흐름 관리 플랫폼을 개인 개발하여 수상했습니다.",
      period: "2026.10",
    },
    {
      title: "UMC 9기 Demo Day",
      prize: "최우수상",
      project: "내폼리폼",
      description:
        "프론트엔드 개발자로 참여하여 실시간 채팅과 결제 기능을 담당했습니다.",
      period: "2026.02",
    },
    {
      title: "디지털 인문학 콘텐츠 개발 연구 발표회",
      prize: "우수상",
      project: "디지털 인문학 콘텐츠",
      description:
        "인문학과 결합한 디지털 콘텐츠를 기획·개발하고 발표했습니다.",
      period: "2025.11",
    },
  ];

  return (
    <section
      id="awards"
      aria-labelledby="awards-heading"
      className="scroll-mt-24 bg-[#FDFCFA] px-6 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1100px]">
        <p className="mb-6 text-lg font-bold tracking-[0.14em] text-[#4263EB]">
          AWARDS
        </p>

        <h2
          id="awards-heading"
          className="break-keep text-[30px] font-extrabold leading-[1.4] tracking-[-0.04em] text-[#252525] sm:text-[38px]"
        >
          도전의 결과로 얻은 성과입니다.
        </h2>

        <p className="mt-4 text-base leading-8 text-[#686862] sm:text-lg">
          직접 만들고, 팀과 함께 완성하며 인정받은 경험입니다.
        </p>

        <ul className="mt-12 border-t border-[#DDDFE5]">
          {awards.map((award) => (
            <li
              key={award.title}
              className="grid gap-5 border-b border-[#E5E7EC] py-8 sm:py-10 md:grid-cols-[140px_minmax(0,1fr)_90px] md:gap-8"
            >
              {/* 수상 등급 */}
              <div>
                <span className="inline-flex rounded-lg bg-[#EDF1FF] px-4 py-2 text-lg font-bold text-[#4263EB]">
                  {award.prize}
                </span>
              </div>

              {/* 수상 내용 */}
              <div>
                <h3 className="break-keep text-xl font-bold leading-snug tracking-tight text-[#252525] sm:text-2xl">
                  {award.title}
                </h3>

                <p className="mt-2 text-base font-medium text-[#4263EB]">
                  {award.project}
                </p>

                <p className="mt-3 break-keep text-base leading-8 text-[#686862]">
                  {award.description}
                </p>
              </div>

              {/* 날짜 */}
              {award.period && (
                <p className="text-sm font-medium tabular-nums text-[#77776F] md:pt-2 md:text-right">
                  {award.period}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AwardsSection;
