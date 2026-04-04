import React from 'react';
import { ResumeBuilderData } from '../types';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';
import { cn } from '../lib/utils';

interface ResumePreviewProps {
  data: ResumeBuilderData;
  showCoverLetter?: boolean;
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ data, showCoverLetter }) => {
  const { personalInfo, experience, education, skills, projects, coverLetter } = data;

  const containerStyles = "bg-white w-full aspect-[1/1.414] p-[clamp(1rem,6cqw,3rem)] text-slate-800 overflow-y-auto font-serif selection:bg-blue-100 [container-type:inline-size] shadow-sm";

  if (showCoverLetter && coverLetter) {
    return (
      <div className={containerStyles}>
        {/* Header (Same as Resume) */}
        <div className="flex items-center justify-between border-b-[clamp(1px,0.4cqw,4px)] border-slate-900 pb-[4cqw] mb-[6cqw] gap-[4cqw]">
          {personalInfo.logoUrl && (
            <div className="w-[15cqw] h-[15cqw] flex-shrink-0">
              <img src={personalInfo.logoUrl} alt="Logo" className="w-full h-full object-contain" />
            </div>
          )}
          <div className={personalInfo.logoUrl ? "text-right flex-1" : "text-center flex-1"}>
            <h1 className="text-[clamp(1.1rem,8cqw,2.5rem)] font-black uppercase tracking-[0.2em] text-slate-900 mb-[1cqw] leading-tight">
              {personalInfo.fullName || 'Your Name'}
            </h1>
            <div className={cn(
              "flex flex-wrap gap-x-[3cqw] gap-y-[1cqw] text-[clamp(0.6rem,2.5cqw,0.9rem)] text-slate-500 font-medium",
              personalInfo.logoUrl ? "justify-end" : "justify-center"
            )}>
              {personalInfo.email && (
                <div className="flex items-center gap-[1cqw]">
                  <Mail className="w-[1.2em] h-[1.2em]" />
                  <span className="break-all">{personalInfo.email}</span>
                </div>
              )}
              {personalInfo.phone && (
                <div className="flex items-center gap-[1cqw]">
                  <Phone className="w-[1.2em] h-[1.2em]" />
                  <span>{personalInfo.phone}</span>
                </div>
              )}
              {personalInfo.location && (
                <div className="flex items-center gap-[1cqw]">
                  <MapPin className="w-[1.2em] h-[1.2em]" />
                  <span>{personalInfo.location}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Date & Recipient */}
        <div className="mb-[5cqw] text-[clamp(0.7rem,3cqw,1rem)]">
          <p className="mb-[2cqw] font-bold text-slate-900">{coverLetter.date}</p>
          {coverLetter.recipient && (
            <div className="whitespace-pre-line font-medium text-slate-700 leading-snug">
              {coverLetter.recipient}
            </div>
          )}
        </div>

        {/* Salutation */}
        <div className="mb-[4cqw] text-[clamp(0.75rem,3.2cqw,1.1rem)] font-black text-slate-900">
          {coverLetter.salutation}
        </div>

        {/* Body */}
        <div className="mb-[8cqw] text-[clamp(0.7rem,3cqw,1rem)] text-slate-600 leading-relaxed whitespace-pre-line font-medium">
          {coverLetter.body || 'Your cover letter body will appear here...'}
        </div>

        {/* Closing */}
        <div className="text-[clamp(0.75rem,3.2cqw,1.1rem)]">
          <p className="mb-[3cqw] font-bold text-slate-900">{coverLetter.closing}</p>
          <p className="font-black text-slate-900 uppercase tracking-[0.2em] border-t-[clamp(1px,0.2cqw,2px)] border-slate-100 pt-[2cqw] inline-block">
            {coverLetter.signature || personalInfo.fullName}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={containerStyles}>
      {/* Header */}
      <div className="flex items-center justify-between border-b-[clamp(1px,0.4cqw,4px)] border-slate-900 pb-[4cqw] mb-[5cqw] gap-[4cqw]">
        {personalInfo.logoUrl && (
          <div className="w-[15cqw] h-[15cqw] flex-shrink-0">
            <img src={personalInfo.logoUrl} alt="Logo" className="w-full h-full object-contain" />
          </div>
        )}
        <div className={personalInfo.logoUrl ? "text-right flex-1" : "text-center flex-1"}>
          <h1 className="text-[clamp(1.1rem,8cqw,2.5rem)] font-black uppercase tracking-[0.2em] text-slate-900 mb-[1cqw] leading-tight">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <div className={cn(
            "flex flex-wrap gap-x-[3cqw] gap-y-[1cqw] text-[clamp(0.6rem,2.5cqw,0.9rem)] text-slate-500 font-medium",
            personalInfo.logoUrl ? "justify-end" : "justify-center"
          )}>
            {personalInfo.email && (
              <div className="flex items-center gap-[1cqw]">
                <Mail className="w-[1.2em] h-[1.2em]" />
                <span className="break-all">{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-[1cqw]">
                <Phone className="w-[1.2em] h-[1.2em]" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-[1cqw]">
                <MapPin className="w-[1.2em] h-[1.2em]" />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.website && (
              <div className="flex items-center gap-[1cqw]">
                <Globe className="w-[1.2em] h-[1.2em]" />
                <span className="break-all">{personalInfo.website}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Experience */}
      {experience.some(exp => exp.company || exp.position) && (
        <div className="mb-[5cqw]">
          <h2 className="text-[clamp(0.7rem,3cqw,1rem)] font-black uppercase tracking-[0.25em] border-b-[clamp(1px,0.2cqw,3px)] border-slate-200 mb-[3cqw] text-slate-900 pb-[1cqw]">Professional Experience</h2>
          <div className="space-y-[4cqw]">
            {experience.map((exp, i) => (
              <div key={i} className="group">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-[1cqw] gap-[0.5cqw]">
                  <h3 className="font-black text-[clamp(0.75rem,3.2cqw,1.1rem)] text-slate-900 leading-tight">{exp.position || 'Position'}</h3>
                  <span className="text-[clamp(0.6rem,2.4cqw,0.8rem)] text-slate-400 italic font-bold whitespace-nowrap">{exp.startDate} — {exp.endDate}</span>
                </div>
                <div className="text-[clamp(0.65rem,2.8cqw,0.9rem)] font-bold text-slate-500 mb-[1.5cqw] uppercase tracking-wider">{exp.company || 'Company'}</div>
                {exp.description && (
                  <ul className="list-none text-[clamp(0.65rem,2.6cqw,0.85rem)] text-slate-600 space-y-[1cqw] leading-relaxed">
                    {exp.description.split('\n').filter(b => b.trim()).map((bullet, j) => (
                      <li key={j} className="relative pl-[3cqw] before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-[1cqw] before:h-[1cqw] before:bg-blue-400 before:rounded-full">
                        {bullet.replace(/^[•\-\*]\s*/, '')}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.some(edu => edu.school || edu.degree) && (
        <div className="mb-[5cqw]">
          <h2 className="text-[clamp(0.7rem,3cqw,1rem)] font-black uppercase tracking-[0.25em] border-b-[clamp(1px,0.2cqw,3px)] border-slate-200 mb-[3cqw] text-slate-900 pb-[1cqw]">Education</h2>
          <div className="space-y-[3cqw]">
            {education.map((edu, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-[0.5cqw]">
                <div>
                  <h3 className="font-black text-[clamp(0.75rem,3.2cqw,1.1rem)] text-slate-900 leading-tight">{edu.school || 'School'}</h3>
                  <div className="text-[clamp(0.65rem,2.8cqw,0.9rem)] text-slate-500 font-bold uppercase tracking-wider mt-[0.5cqw]">{edu.degree || 'Degree'}</div>
                </div>
                <span className="text-[clamp(0.6rem,2.4cqw,0.8rem)] text-slate-400 italic font-bold whitespace-nowrap">{edu.startDate} — {edu.endDate}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.some(skill => skill.trim()) && (
        <div className="mb-[5cqw]">
          <h2 className="text-[clamp(0.7rem,3cqw,1rem)] font-black uppercase tracking-[0.25em] border-b-[clamp(1px,0.2cqw,3px)] border-slate-200 mb-[3cqw] text-slate-900 pb-[1cqw]">Skills</h2>
          <div className="flex flex-wrap gap-x-[4cqw] gap-y-[1.5cqw]">
            {skills.filter(s => s.trim()).map((skill, i) => (
              <div key={i} className="flex items-center gap-[1.5cqw]">
                <div className="w-[1cqw] h-[1cqw] bg-slate-300 rounded-full" />
                <span className="text-[clamp(0.65rem,2.6cqw,0.85rem)] text-slate-600 font-bold uppercase tracking-wide">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.some(p => p.name || p.description) && (
        <div className="mb-[5cqw]">
          <h2 className="text-[clamp(0.7rem,3cqw,1rem)] font-black uppercase tracking-[0.25em] border-b-[clamp(1px,0.2cqw,3px)] border-slate-200 mb-[3cqw] text-slate-900 pb-[1cqw]">Projects</h2>
          <div className="space-y-[3cqw]">
            {projects.map((project, i) => (
              <div key={i}>
                <div className="flex justify-between items-baseline mb-[1cqw]">
                  <h3 className="font-black text-[clamp(0.75rem,3.2cqw,1.1rem)] text-slate-900 flex items-center gap-[1.5cqw] leading-tight">
                    {project.name || 'Project Name'}
                    {project.link && <ExternalLink className="w-[1.1em] h-[1.1em] text-blue-500" />}
                  </h3>
                </div>
                <p className="text-[clamp(0.65rem,2.6cqw,0.85rem)] text-slate-600 leading-relaxed font-medium">{project.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumePreview;
