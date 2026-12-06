import { personalData } from "@/utils/data/personal-data";

function AboutSection() {
  return (
    <div id="about" className="my-12 lg:my-16 relative">
      <div className="hidden lg:flex flex-col items-center absolute top-16 -right-8">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md">
          ABOUT ME
        </span>
        <span className="h-36 w-[2px] bg-[#1a1443]"></span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        <div>
          <p className="font-medium mb-5 text-[#16f2b3] text-xl uppercase">
            Who I am?
          </p>
          <p className="text-gray-200 text-sm lg:text-lg">
            {personalData.description}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 content-center lg:pr-20">
          {personalData.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-[#1f223c] bg-[#11152c] p-5 lg:p-6 transition-all duration-500 hover:border-violet-500 odd:last:col-span-2"
            >
              <p className="text-3xl lg:text-4xl font-bold text-pink-500">{item.value}</p>
              <p className="mt-2 text-sm lg:text-base text-gray-300">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AboutSection;
