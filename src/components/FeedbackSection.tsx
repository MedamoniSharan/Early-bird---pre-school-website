import { Quote, Star, HeartHandshake } from 'lucide-react';
import { PARENT_FEEDBACK } from '../data/preschoolContent';
import { WaveDivider } from './WaveDivider';

export function FeedbackSection() {
  return (
    <section id="parent-feedback" className="bg-[#FFF8DC] overflow-hidden">
      <WaveDivider fillColor="#FFF8DC" bgColor="#EFE4FF" variant="hills" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4C227C] text-white text-xs font-semibold uppercase tracking-wider">
            <HeartHandshake className="w-3.5 h-3.5 text-[#FFBE0B]" aria-hidden="true" />
            <span>Parent Voices & Feedback</span>
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-slate-950 text-balance">
            Trusted by Happy Parents in Kanuru, Vijayawada
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
            Hear directly from families whose children have grown in confidence, communication, values, and joyful independence at Early Wings Preschool.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {PARENT_FEEDBACK.map((item) => (
            <article
              key={item.id}
              style={{ borderTopColor: item.accentColor, borderTopWidth: '5px' }}
              className="bg-white border-2 border-amber-200/90 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-1 text-[#F59E0B]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#FFBE0B] text-[#F59E0B]" aria-hidden="true" />
                    ))}
                  </div>
                  <span
                    style={{ backgroundColor: `${item.accentColor}15`, color: item.accentColor }}
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                  >
                    {item.highlight}
                  </span>
                </div>

                <div className="relative space-y-3">
                  <Quote className="w-7 h-7 text-amber-300 shrink-0" aria-hidden="true" />
                  <div className="space-y-2.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed font-normal">
                    {item.paragraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-amber-100 flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-base font-semibold text-slate-950">
                    {item.author}
                  </p>
                  <p className="text-xs font-medium text-[#4C227C]">
                    {item.relation}
                  </p>
                </div>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  Verified Parent
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
