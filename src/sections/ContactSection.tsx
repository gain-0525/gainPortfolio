const ContactSection = () => {
  const channels = [
    {
      label: "Email",
      value: "kimgain0525@sookmyung.ac.kr",
      href: "mailto:kimgain0525@sookmyung.ac.kr",
      external: false,
    },
    {
      label: "GitHub",
      value: "github.com/gain-0525",
      href: "https://github.com/gain-0525",
      external: true,
    },
    {
      label: "Blog",
      value: "gannispace.tistory.com",
      href: "https://gannispace.tistory.com/",
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 bg-[#FDFCFA] px-6 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1100px]">
        <p className="mb-6 text-lg font-bold tracking-[0.14em] text-[#4263EB]">
          CONTACT
        </p>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Message */}
          <div>
            <h2
              id="contact-heading"
              className="break-keep text-[30px] font-extrabold leading-[1.4] tracking-[-0.04em] text-[#252525] sm:text-[38px]"
            >
              함께 만들 기회를
              <br />
              <span className="text-[#4263EB]">기다립니다.</span>
            </h2>

            <p className="mt-5 max-w-[440px] break-keep text-base leading-8 text-[#686862] sm:text-lg">
              채용과 프로젝트 제안, 개발 경험에 대한 이야기를 환영합니다. 궁금한
              점이 있다면 이메일로 연락해 주세요.
            </p>
          </div>

          {/* Channels */}
          <ul className="border-t border-[#DDDFE5]">
            {channels.map((channel) => (
              <li key={channel.label} className="border-b border-[#E5E7EC]">
                <a
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  aria-label={`${channel.label}: ${channel.value}${
                    channel.external ? " (새 탭)" : ""
                  }`}
                  className="group flex items-center justify-between gap-4 rounded-sm py-6 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4263EB]"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#77776F]">
                      {channel.label}
                    </p>

                    <p className="mt-2 break-all text-base font-medium text-[#252525] transition-colors group-hover:text-[#4263EB] sm:text-lg">
                      {channel.value}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5E7EC] bg-white text-lg text-[#686862] transition-colors group-hover:border-[#4263EB] group-hover:bg-[#4263EB] group-hover:text-white"
                  >
                    {channel.external ? "↗" : "→"}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <footer className="mt-20 flex flex-col gap-2 border-t border-[#E5E7EC] pt-6 text-sm text-[#77776F] sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-[#252525]">
            Gain Kim<span className="text-[#4263EB]">.</span>
          </p>
          <p>© {new Date().getFullYear()} Gain Kim</p>
        </footer>
      </div>
    </section>
  );
};

export default ContactSection;
