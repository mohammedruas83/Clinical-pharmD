import React from 'react';
import { ExternalLink, PlayCircle, Youtube } from 'lucide-react';
import { VideoLectureLink } from '../data/youtubeResources';

interface VideoLecturesSectionProps {
  topicTitle: string;
  ninjaNerd: VideoLectureLink[];
  additionalLectures: VideoLectureLink[];
}

export const VideoLecturesSection: React.FC<VideoLecturesSectionProps> = ({
  topicTitle,
  ninjaNerd,
  additionalLectures,
}) => {
  const ninjaNerdList = ninjaNerd.filter((v) => v.channel === 'Ninja Nerd');
  const najeebList = ninjaNerd.filter((v) => v.channel === 'Dr. Najeeb Lectures');
  const hasDirectPrimary = ninjaNerdList.length > 0 || najeebList.length > 0;

  const renderLectureCard = (vid: VideoLectureLink, idx: number, accent: 'rose' | 'amber') => (
    <a
      key={`${vid.url}-${idx}`}
      href={vid.url}
      target="_blank"
      rel="noreferrer"
      className="group p-4 rounded-xl bg-navy-900 dark:bg-slate-950 border border-navy-800 dark:border-slate-800 hover:border-teal-400 text-white transition-colors flex flex-col justify-between gap-2.5"
    >
      <div className="space-y-1.5">
        <p
          className={`text-[11px] font-semibold flex items-center gap-1.5 ${
            accent === 'amber' ? 'text-amber-300' : 'text-rose-300'
          }`}
        >
          <Youtube className="w-3.5 h-3.5 shrink-0" />
          {vid.channel} · Direct Video
        </p>
        <p className="text-sm font-bold leading-snug group-hover:text-teal-300 transition-colors">
          {vid.title}
        </p>
        <p className="text-xs text-slate-300 leading-relaxed">{vid.focus}</p>
      </div>
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 pt-1">
        <PlayCircle className="w-3.5 h-3.5 shrink-0" />
        Watch Video on YouTube
        <ExternalLink className="w-3 h-3 shrink-0" />
      </span>
    </a>
  );

  return (
    <section
      id="sec-videos"
      className="no-print scroll-mt-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 space-y-6"
    >
      <div className="space-y-1.5 pb-4 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 flex items-center gap-1.5">
          <Youtube className="w-4 h-4 text-rose-600 dark:text-rose-400" />
          Verified Chapter Video Lectures · Web Only (Excluded from PDFs)
        </p>
        <h2 className="text-xl font-bold text-navy-900 dark:text-white">
          Video Lectures — {topicTitle}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {hasDirectPrimary
            ? 'Direct Ninja Nerd and/or Dr. Najeeb Sir lectures covering this exact topic (no repeated or filler playlist links).'
            : 'No direct Ninja Nerd or Dr. Najeeb Sir video is linked for this chapter. Use the concise supporting review options below.'}
        </p>
      </div>

      {/* Verified Direct Ninja Nerd Videos (shown ONLY if Ninja Nerd has a direct video for this chapter) */}
      {ninjaNerdList.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wide text-rose-700 dark:text-rose-400 flex items-center gap-1.5">
            <Youtube className="w-4 h-4" />
            Ninja Nerd ({ninjaNerdList.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {ninjaNerdList.map((vid, idx) => renderLectureCard(vid, idx, 'rose'))}
          </div>
        </div>
      )}

      {/* Verified Direct Dr. Najeeb Sir Videos (shown ONLY if Dr. Najeeb has a direct video for this chapter) */}
      {najeebList.length > 0 && (
        <div
          className={`space-y-3 ${
            ninjaNerdList.length > 0 ? 'pt-4 border-t border-slate-200 dark:border-slate-800' : ''
          }`}
        >
          <h3 className="text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
            <Youtube className="w-4 h-4" />
            Dr. Najeeb Sir ({najeebList.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {najeebList.map((vid, idx) => renderLectureCard(vid, idx, 'amber'))}
          </div>
        </div>
      )}

      {/* Minimal Supporting Review Links */}
      {additionalLectures.length > 0 && (
        <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Quick Topic Review Channels
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {additionalLectures.map((vid, idx) => (
              <a
                key={`${vid.url}-${idx}`}
                href={vid.url}
                target="_blank"
                rel="noreferrer"
                className="group p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 hover:border-teal-500 transition-colors flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                    {vid.channel}
                  </p>
                  <p className="text-sm font-bold text-navy-900 dark:text-white leading-snug group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors">
                    {vid.title}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {vid.focus}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 dark:text-slate-200 group-hover:text-teal-700 dark:group-hover:text-teal-400">
                  <PlayCircle className="w-3.5 h-3.5" />
                  Open on YouTube
                  <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
