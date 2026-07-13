"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/portfolio";
import { ReactiveElement } from "@/components/ui/ReactiveElement";

export function Projects() {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="px-0 relative z-10"
    >
      <div className="flex flex-col">
        {projects.map((project, index) => (
          <ReactiveElement key={project.url} strength={20}>
            <motion.div
              id={`project-${index}`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="relative w-full min-h-[78svh] md:h-screen"
            >
              <iframe
                src={project.url}
                className="absolute inset-0 w-full h-full"
                title={project.title}
                loading="lazy"
              />
              <div className="absolute inset-0 flex flex-col justify-center items-center bg-black/55 md:bg-black/50 backdrop-blur-[2px] md:backdrop-blur-sm px-5 py-10">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-center">{project.title}</h3>
                <p className="text-base md:text-lg mb-6 md:mb-8 text-center max-w-2xl leading-relaxed">
                  {project.description}
                </p>
                <Button asChild>
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    Visit Project
                  </a>
                </Button>
              </div>
            </motion.div>
          </ReactiveElement>
        ))}
      </div>
    </motion.section>
  );
}
