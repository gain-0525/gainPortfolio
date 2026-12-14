const SkillsSection = () => {
  const skillGroups = [
    {
      title: "Backend",
      description: "API 설계와 서버 로직 구현",
      skills: [
        "Java",
        "Spring Boot",
        "Spring Data JPA",
        "Gradle",
        "REST API",
        "JWT",
        "Spring Security",
        "Swagger",
        "Postman",
        "Node.js",
      ],
    },
    {
      title: "Frontend",
      description: "사용자 인터페이스와 상태 관리",
      skills: [
        "React",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "Vite",
        "TanStack Query",
        "Zustand",
        "Axios",
        "React Router",
        "Tiptap",
        "Socket.IO",
      ],
    },
    {
      title: "Database & Deployment",
      description: "데이터베이스 구축과 서비스 배포",
      skills: ["MySQL", "AWS EC2", "Linux", "systemd", "Vercel"],
    },
    {
      title: "AI & Embedded",
      description: "모델 실행과 센서·모터 연동",
      skills: ["Python", "PyTorch", "OpenCV", "Raspberry Pi", "I2C", "GPIO"],
    },
    {
      title: "Automation",
      description: "반복 업무 자동화와 데이터 연동",
      skills: ["Google Apps Script", "Google Sheets", "PptxGenJS"],
    },
    {
      title: "Collaboration",
      description: "버전 관리와 협업",
      skills: ["Git", "GitHub", "GitHub Actions", "npm"],
    },
  ];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 bg-[#FDFCFA] px-6 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1100px]">
        {/* Section label */}
        <p className="mb-6 text-lg font-bold tracking-[0.14em] text-[#4263EB]">
          SKILLS
        </p>

        {/* Title */}
        <h2
          id="skills-heading"
          className="break-keep text-[30px] font-extrabold leading-[1.4] tracking-[-0.04em] text-[#252525] sm:text-[38px]"
        >
          서비스를 만들며 쌓아온
          <br className="sm:hidden" /> 기술들입니다.
        </h2>

        <p className="mt-4 break-keep text-base leading-8 text-[#686862] sm:text-lg">
          프로젝트에서 직접 사용한 기술을 분야별로 정리했습니다.
        </p>

        {/* Skills */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <article
              key={group.title}
              className="rounded-2xl border border-[#E5E7EE] bg-white p-6 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF1FF] font-mono text-sm font-semibold text-[#4263EB]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[#252525]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#77776F]">
                    {group.description}
                  </p>
                </div>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2 border-t border-[#EEEFF3] pt-5">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-[#E8EBF2] bg-[#F7F8FB] px-3 py-2 text-sm font-medium text-[#454B5D]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
