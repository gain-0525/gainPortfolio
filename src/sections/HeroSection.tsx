//import profileImage from "../assets/portfolio_profile.png";
const AboutSection = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 bg-[#FDFCFA] px-6 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1100px]">
        <p className="my-10 text-lg font-bold tracking-[0.14em] text-[#4263EB]">
          ABOUT ME
        </p>

        <div className="grid items-start gap-12 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
          {/* 왼쪽: 사진과 기본 정보 */}
          <aside className="mx-auto w-full max-w-[280px] lg:mx-0">
            <div className="mt-2 w-[180px] max-w-full overflow-hidden rounded-2xl">
              {/*<img
                src={profileImage}
                alt="프로필 사진"
                width={680}
                height={680}
                loading="lazy"
                className="block aspect-square w-full object-cover object-[center_35%]"
              /> */}
              <div className="flex aspect-square w-[180px] max-w-full items-center justify-center rounded-2xl bg-[#ECEEF3]">
                <span className="text-sm text-[#77776F]">프로필 사진</span>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-3xl font-bold tracking-tight text-[#252525]">
                김가인
                <span className="ml-3 text-base font-normal text-[#77776F]">
                  Gain Kim
                </span>
              </h3>

              <p className="mt-2 text-lg font-medium text-[#4263EB]">
                Full Stack Developer
              </p>

              <dl className="mt-5 space-y-4 border-t border-[#E4E4DD] pt-5">
                <div>
                  <dt className="text-base text-[#77776F]">Education</dt>
                  <dd className="mt-1.5 break-keep text-base leading-6 text-[#45453F]">
                    숙명여자대학교 소프트웨어학부
                  </dd>
                </div>

                <div>
                  <dt className="text-base text-[#77776F]">Email</dt>
                  <dd className="mt-1.5">
                    <a
                      href="mailto:kimgain0525@sookmyung.ac.kr"
                      className="break-all text-base text-[#45453F] underline-offset-4 transition-colors hover:text-[#4263EB] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4263EB]"
                    >
                      kimgain0525@sookmyung.ac.kr
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-base text-[#77776F]">Channel</dt>
                  <dd className="mt-1.5 flex flex-wrap gap-x-4 gap-y-2">
                    <a
                      href="https://github.com/gain-0525"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base text-[#45453F] underline-offset-4 transition-colors hover:text-[#4263EB] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4263EB]"
                    >
                      GitHub ↗
                    </a>

                    <a
                      href="https://gannispace.tistory.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base text-[#45453F] underline-offset-4 transition-colors hover:text-[#4263EB] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4263EB]"
                    >
                      Blog ↗
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>

          {/* 오른쪽: 소개 */}
          <div>
            <h2
              id="about-heading"
              className="break-keep text-[30px] font-extrabold leading-[1.4] tracking-[-0.04em] text-[#252525] sm:text-[38px] lg:text-[42px]"
            >
              사용자 경험부터 서비스의 구조까지,
              <br />
              <span className="text-[#4263EB]">함께 고민합니다.</span>
            </h2>

            <p className="mt-6 break-keep text-lg font-semibold leading-8 text-[#45453F]">
              작은 불편을 발견하고,
              <br className="sm:hidden" /> 실제로 쓰이는 서비스로 개선합니다.
            </p>

            <div className="mt-6 space-y-5 break-keep text-[18px] leading-8 text-[#686862]">
              <p>
                안녕하세요, 풀스택 개발자{" "}
                <strong className="font-semibold text-[#252525]">김가인</strong>
                입니다. React와 TypeScript를 기반으로 사용자 중심의 웹 서비스를
                개발하며, Java와 Spring Boot를 활용한 백엔드까지 경험을 넓혀가고
                있습니다.
              </p>

              <p>
                API 설계, 데이터베이스 모델링, 데이터 정합성 검증과 예외
                처리부터 AWS 기반 서버 배포까지 직접 경험하며 서비스의 전체
                흐름을 이해하고 연결합니다.
              </p>

              <p>
                기능 구현에 더해{" "}
                <strong className="font-semibold text-[#252525]">
                  안정적인 데이터 처리와 직관적인 사용자 경험
                </strong>
                을 함께 고민하고, 실제 사용 과정에서 발견한 문제를 꾸준히
                개선하는 개발자를 지향합니다.
              </p>
            </div>

            <a
              href="mailto:kimgain0525@sookmyung.ac.kr"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#4263EB] px-5 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#3451C6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4263EB]"
            >
              이메일로 연락하기
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
              >
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
