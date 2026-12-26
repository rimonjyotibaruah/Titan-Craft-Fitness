import { useState } from 'react';
import { MoreHorizontal, Star } from 'lucide-react';
import { MEMBER_REVIEWS } from '../config/siteConfig';

export function ReviewsSection() {
  const [showAll, setShowAll] = useState(false);

  const visibleReviews = showAll ? MEMBER_REVIEWS : MEMBER_REVIEWS.slice(0, 3);
  const hiddenCount = MEMBER_REVIEWS.length - 3;

  return (
    <section id="reviews" className="scroll-mt-16 border-b border-[#E5E7EB] bg-[#FAF9F6] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#B45309]">Local Member Feedback</p>
            <h2 className="text-balance font-display mt-2 text-3xl font-bold uppercase tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.75rem]">
              Trusted by Members Across Charaideo
            </h2>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#475569] tabular-nums">
            <div className="flex items-center text-[#B45309]" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span className="font-semibold text-[#0F172A]">4.9/5</span>
            <span aria-hidden="true">·</span>
            <span>148 reviews</span>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-6"
            >
              <div>
                <div
                  className="flex items-center gap-0.5 text-[#B45309]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-4 w-4 ${idx < review.rating ? 'fill-current' : 'text-[#CBD5E1]'}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-[#334155]">
                  “{review.quote}”
                </blockquote>
              </div>

              <footer className="mt-6 border-t border-[#F1F5F9] pt-4">
                <p className="text-sm font-semibold text-[#0F172A]">{review.name}</p>
                <p className="mt-0.5 text-xs text-[#475569]">
                  {review.area} · {review.plan} · {review.memberSince}
                </p>
              </footer>
            </article>
          ))}
        </div>

        {/* ••• Toggle Button to reveal/collapse 3 additional reviews */}
        {hiddenCount > 0 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
            >
              <MoreHorizontal className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
              <span>{showAll ? 'Show Fewer Reviews' : `View All Reviews (${MEMBER_REVIEWS.length})`}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
