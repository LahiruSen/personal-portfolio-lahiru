import Link from 'next/link';
import * as React from 'react';
import { FaCode, FaExternalLinkAlt } from 'react-icons/fa';

function ProjectCard({ project }) {

  return (
    <div className="from-[#18181c] border-[#34343b] relative rounded-lg border bg-gradient-to-r to-[#18181c] w-full">
      <div className="flex flex-row">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-brand to-brand"></div>
        <div className="h-[1px] w-full bg-gradient-to-r from-brand to-transparent"></div>
      </div>
      <div className="px-4 lg:px-8 py-3 lg:py-5 relative">
        <div className="flex flex-row space-x-1 lg:space-x-2 absolute top-1/2 -translate-y-1/2">
          <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-neutral-600"></div>
          <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-neutral-600"></div>
          <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-neutral-600"></div>
        </div>
        <p className="text-center ml-3 text-brand-light text-base lg:text-xl">
          {project.name}
        </p>
      </div>
      <div className="overflow-hidden border-t-[2px] border-[#34343b] px-4 lg:px-8 py-4 lg:py-8">
        <code className="font-mono text-xs md:text-sm lg:text-base">
          <div className="blink">
            <span className="mr-2 text-brand-light">const</span>
            <span className="mr-2 text-white">project</span>
            <span className="mr-2 text-brand-light">=</span>
            <span className="text-gray-400">{'{'}</span>
          </div>
          <div>
            <span className="ml-4 lg:ml-8 mr-2 text-white">name:</span>
            <span className="text-gray-400">{`'`}</span>
            <span className="text-neutral-200">{project.name}</span>
            <span className="text-gray-400">{`',`}</span>
          </div>

          <div className="ml-4 lg:ml-8 mr-2">
            <span className=" text-white">tools:</span>
            <span className="text-gray-400">{` ['`}</span>
            {
              project.tools.map((tag, i) => (
                <React.Fragment key={i}>
                  <span className="text-neutral-200">{tag}</span>
                  {
                    project.tools?.length - 1 !== i &&
                    <span className="text-gray-400">{`', '`}</span>
                  }
                </React.Fragment>
              ))
            }
            <span className="text-gray-400">{"],"}</span>
          </div>
          <div>
            <span className="ml-4 lg:ml-8 mr-2 text-white">myRole:</span>
            <span className="text-neutral-400">{project.role}</span>
            <span className="text-gray-400">,</span>
          </div>
          <div className="ml-4 lg:ml-8 mr-2">
            <span className="text-white">Description:</span>
            <span className="text-neutral-400">{' ' + project.description.replace(/\.$/, '')}</span>
            <span className="text-gray-400">,</span>
          </div>
          <div><span className="text-gray-400">{`};`}</span></div>
        </code>
        {(project.code || project.demo) && (
          <div className="mt-5 flex flex-wrap gap-3">
            {project.code && (
              <Link href={project.code} target="_blank" className="flex items-center gap-2 rounded-full border border-[#4a4a53] px-4 py-1.5 text-xs md:text-sm text-white transition-all duration-300 hover:border-brand hover:text-brand-light">
                <FaCode /> Code
              </Link>
            )}
            {project.demo && (
              <Link href={project.demo} target="_blank" className="flex items-center gap-2 rounded-full border border-[#4a4a53] px-4 py-1.5 text-xs md:text-sm text-white transition-all duration-300 hover:border-brand hover:text-brand-light">
                <FaExternalLinkAlt /> {project.demo.includes('arxiv.org') ? 'Paper' : 'Live'}
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;