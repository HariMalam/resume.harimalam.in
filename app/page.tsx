'use client';
import { ContactLink } from "@/components/ContactLink";
import PrintButton from "@/components/PrintButton";
import { ProjectEntry } from "@/components/ProjectEntry";
import { Section } from "@/components/Section";
import { SkillChip } from "@/components/SkillChip";
import { TimelineEntry } from "@/components/TimelineEntry";
import { education, experience, personalInfo, projects, sections, skills } from "@/data/resumeData";

export default function App() {
    return (
        <>
            {/* The PrintButton is a client component, so it's included here. */}
            <PrintButton />

            <main className="a4-sheet text-gray-800">
                {/* ==== HEADER: NAME & CONTACT ==== */}
                <header className="text-center border-b pb-6 mb-6 print:pb-4 print:mb-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">{personalInfo.name}</h1>
                    <p className="text-lg md:text-xl text-blue-600 font-medium mt-2">{personalInfo.title}</p>
                    <div className="flex justify-center items-center flex-wrap gap-x-4 gap-y-2 md:gap-x-6 mt-4 text-sm text-gray-600">
                        {personalInfo.contact.map(link => <ContactLink key={link.text} {...link} />)}
                    </div>
                </header>

                {/* ==== SUMMARY SECTION ==== */}
                <Section title={sections.summary.title}>
                    <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
                </Section>

                {/* ==== SKILLS SECTION ==== */}
                <Section title={sections.skills.title}>
                    <div className="space-y-4">
                        {Object.entries(skills).map(([category, skillList]) => (
                            <div key={category}>
                                <h3 className="font-semibold text-gray-700 mb-2 capitalize">{category}</h3>
                                <div className="flex flex-wrap gap-2">{skillList.map(skill => <SkillChip key={skill.name} {...skill} />)}</div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* ==== EXPERIENCE SECTION ==== */}
                <Section title={sections.experience.title}>
                    {experience.map((job, index) => <TimelineEntry key={index} {...job} />)}
                </Section>

                {/* ==== PROJECTS SECTION ==== */}
                <Section title={sections.projects.title}>
                    <div className="space-y-6">
                        {projects.map((project, index) => <ProjectEntry key={index} {...project} />)}
                    </div>
                </Section>

                {/* ==== EDUCATION SECTION ==== */}
                <Section title={sections.education.title}>
                    {education.map((school, index) => <TimelineEntry key={index} {...school} />)}
                </Section>

                {/* ==== DECLARATION ==== */}
                <Section title={sections.declaration.title}>
                    <p className="font-medium italic text-md">
                        I hereby declare that all the information provided above is true and accurate to the best of my knowledge and belief.
                    </p>
                </Section>
            </main>
        </>
    );
}