import { personalData } from "@/utils/data/personal-data";
import Link from "next/link";
import { BsGithub, BsLinkedin, BsMedium } from "react-icons/bs";
import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";

const heroSkills = ['Java', 'Spring Boot', 'React', 'Ruby on Rails', 'Kafka', 'AWS', 'Claude Code'];

function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-between py-4 lg:py-12">

      <div className="grid grid-cols-1 items-start lg:grid-cols-2 lg:gap-12 gap-y-8">
        <div className="order-2 lg:order-1 flex flex-col items-start justify-center p-2 pb-20 md:pb-10 lg:pt-10">
          <h1 className="text-3xl font-bold leading-10 text-white md:font-extrabold lg:text-[2.6rem] lg:leading-[3.5rem]">
            Hello, <br />
            This is {' '}
            <span className=" text-brand-light">{personalData.name}</span>
            {`, I'm a `}
            <span>{personalData.designation}</span>
            .
          </h1>

          <div className="my-12 flex items-center gap-5">
            {[
              { href: personalData.github, label: "GitHub", Icon: BsGithub },
              { href: personalData.linkedIn, label: "LinkedIn", Icon: BsLinkedin },
              { href: personalData.medium, label: "Medium", Icon: BsMedium },
            ].filter(({ href }) => href).map(({ href, label, Icon }) => (
              <Link
                key={label}
                href={href}
                target='_blank'
                aria-label={label}
                className="transition-all text-brand-light hover:scale-125 duration-300"
              >
                <Icon size={30} />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link href="#contact" className="bg-brand p-[1px] rounded-full transition-all duration-300">
              <button className="px-3 text-xs md:px-8 py-3 md:py-4 bg-[#18181c] rounded-full border-none text-center md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out  md:font-semibold flex items-center gap-1 hover:gap-3">
                <span>Contact me</span>
                <RiContactsFill size={16} />
              </button>
            </Link>

            {personalData.resume && (
              <Link className="flex items-center gap-1 hover:gap-3 rounded-full bg-brand hover:bg-brand-dark px-3 md:px-8 py-3 md:py-4 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline md:font-semibold" role="button" target="_blank" href={personalData.resume}
              >
                <span>Get Resume</span>
                <MdDownload size={16} />
              </Link>
            )}
          </div>

        </div>
        <div className="order-1 lg:order-2 from-[#18181c] border-[#34343b] relative rounded-lg border bg-gradient-to-r to-[#18181c]">
          <div className="flex flex-row">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-brand to-brand"></div>
            <div className="h-[1px] w-full bg-gradient-to-r from-brand to-transparent"></div>
          </div>
          <div className="px-4 lg:px-8 py-5">
            <div className="flex flex-row space-x-2">
              <div className="h-3 w-3 rounded-full bg-neutral-600"></div>
              <div className="h-3 w-3 rounded-full bg-neutral-600"></div>
              <div className="h-3 w-3 rounded-full bg-neutral-600"></div>
            </div>
          </div>
          <div className="overflow-hidden border-t-[2px] border-[#34343b] px-4 lg:px-8 py-4 lg:py-8">
            <code className="font-mono text-xs md:text-sm lg:text-base">
              <div className="blink">
                <span className="mr-2 text-brand-light">const</span>
                <span className="mr-2 text-white">coder</span>
                <span className="mr-2 text-brand-light">=</span>
                <span className="text-gray-400">{'{'}</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">name:</span>
                <span className="text-gray-400">{`'`}</span>
                <span className="text-neutral-200">{personalData.name}</span>
                <span className="text-gray-400">{`',`}</span>
              </div>
              <div className="ml-4 lg:ml-8 mr-2">
                <span className=" text-white">skills:</span>
                <span className="text-gray-400">{`['`}</span>
                {heroSkills.map((skill, i) => (
                  <span key={skill}>
                    <span className="text-neutral-200">{skill}</span>
                    {i < heroSkills.length - 1 && <span className="text-gray-400">{"', '"}</span>}
                  </span>
                ))}
                <span className="text-gray-400">{"'],"}</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">hardWorker:</span>
                <span className="text-neutral-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">quickLearner:</span>
                <span className="text-neutral-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">problemSolver:</span>
                <span className="text-neutral-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-neutral-300">hireable:</span>
                <span className="text-neutral-400">function</span>
                <span className="text-gray-400">{'() {'}</span>
              </div>
              <div>
                <span className="ml-8 lg:ml-16 mr-2 text-neutral-400">return</span>
                <span className="text-gray-400">{`(`}</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-neutral-400">this.</span>
                <span className="mr-2 text-white">hardWorker</span>
                <span className="text-neutral-200">&amp;&amp;</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-neutral-400">this.</span>
                <span className="mr-2 text-white">problemSolver</span>
                <span className="text-neutral-200">&amp;&amp;</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-neutral-400">this.</span>
                <span className="mr-2 text-white">skills.length</span>
                <span className="mr-2 text-neutral-200">&gt;=</span>
                <span className="text-neutral-400">5</span>
              </div>
              <div><span className="ml-8 lg:ml-16 mr-2 text-gray-400">{`);`}</span></div>
              <div><span className="ml-4 lg:ml-8 text-gray-400">{`};`}</span></div>
              <div><span className="text-gray-400">{`};`}</span></div>
            </code>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;