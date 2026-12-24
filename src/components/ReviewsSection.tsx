import { ExternalLink, Facebook, Quote, ShieldCheck, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';

const GOOGLE_REVIEWS_URL = 'https://share.google/0i7DmdErR8VC4IdgK';
const GOOGLE_LEAVE_REVIEW_URL = 'https://share.google/0i7DmdErR8VC4IdgK';
const FACEBOOK_URL = 'https://www.facebook.com/kylefringer/';

export function ReviewsSection() {
  const { language } = useLanguage();
  const { cms } = useCms();
  const sec = cms.sections.reviews;
  const biz = cms.business;
  const reviews = cms.reviews || [];

  const hasReviews = reviews.length > 0;
  const reviewCount = biz.googleReviewCount || reviews.length;
  const rating = biz.googleRating || 5.0;

  return (
    <section
      id="reviews"
      className="wood-grain-band text-[#F7F7F2] py-16 sm:py-22 border-b border-[var(--cv-accent)]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-semibold text-[var(--cv-accent)]">
              {sec.kicker[language]}
            </p>
            <h2
              className="font-display text-4xl sm:text-6xl tracking-tight text-white leading-[1.04]"
              style={{ textWrap: 'balance' }}
            >
              {sec.title[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#F3EFE3]/85 leading-relaxed">
              {sec.subtitle[language]}
            </p>
          </div>

          {hasReviews ? (
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-[var(--cv-dark-card)] border border-[var(--cv-sage)]/45 rounded-xl px-5 py-4 shrink-0">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-display text-3xl text-white leading-none tabular-nums">
                    {rating.toFixed(1)}
                  </span>
                  <div
                    className="flex items-center gap-0.5 text-[var(--cv-accent)]"
                    aria-label={`${rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                </div>
                <p className="text-xs font-mono text-[#D6DAC4]/90">
                  {language === 'es'
                    ? `${reviewCount} ${reviewCount === 1 ? 'reseña verificada' : 'reseñas verificadas'}`
                    : `${reviewCount} verified ${reviewCount === 1 ? 'review' : 'reviews'}`}
                </p>
              </div>
              <a
                href={GOOGLE_LEAVE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white px-4 py-2.5 text-xs font-bold transition-colors whitespace-nowrap"
              >
                <span>{language === 'es' ? 'Dejar Reseña' : 'Leave a Review'}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
              >
                <span>{language === 'es' ? 'Perfil en Google' : 'Google Business Profile'}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 hover:border-[var(--cv-accent)] bg-white/5 hover:bg-white/10 text-white px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Facebook className="w-4 h-4 text-[var(--cv-accent)]" aria-hidden="true" />
                <span>{language === 'es' ? 'Facebook de Kyle Fringer' : 'Facebook Page'}</span>
              </a>
            </div>
          )}
        </div>

        {hasReviews ? (
          <>
            <div
              className={`grid grid-cols-1 gap-5 ${
                reviews.length <= 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
              }`}
            >
              {reviews.map((review) => {
                const text = language === 'es' ? review.textEs : review.textEn;
                const safeRating = Math.min(5, Math.max(1, Math.round(review.rating || 5)));

                return (
                  <article
                    key={review.id}
                    className="bg-[var(--cv-dark-card)]/95 border border-[var(--cv-sage)]/35 rounded-xl p-6 flex flex-col justify-between gap-4 shadow-sm"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className="flex items-center gap-0.5 text-[var(--cv-accent)]"
                          aria-label={`${safeRating} out of 5 stars`}
                        >
                          {Array.from({ length: safeRating }).map((_, idx) => (
                            <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
                          ))}
                        </div>
                        <Quote className="w-4 h-4 text-[var(--cv-sage)] shrink-0" aria-hidden="true" />
                      </div>

                      <p className="text-base text-[#F7F7F2]/95 leading-relaxed font-medium">
                        “{text}”
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-white/10">
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-white truncate">
                          {review.author}
                        </p>
                        <p className="text-xs text-[#D6DAC4]/85 truncate">
                          {review.location}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}

              {reviews.length === 1 && (
                <div className="bg-[var(--cv-dark-card)]/95 border border-[var(--cv-sage)]/35 rounded-xl p-6 flex flex-col justify-between gap-4 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-[var(--cv-primary)]/25 text-[var(--cv-accent)] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl sm:text-2xl text-white">
                        {language === 'es'
                          ? 'Perfiles verificados en Google y Facebook'
                          : 'Verified Google & Facebook Profiles'}
                      </h3>
                      <p className="text-sm text-[#D6DAC4]/90 leading-relaxed">
                        {language === 'es'
                          ? 'Consulta la ficha oficial de Back 40 Mulching Service, LLC en Google Maps y las actualizaciones de Kyle Fringer en Facebook.'
                          : 'View Back 40 Mulching Service, LLC directly on Google Business Profile and follow Kyle Fringer’s recent Big Bend projects on Facebook.'}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                    <span className="text-xs font-mono text-[var(--cv-accent)]">
                      {biz.cityState}
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={GOOGLE_REVIEWS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[var(--cv-accent)] transition-colors"
                      >
                        <span>Google</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={FACEBOOK_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[var(--cv-accent)] transition-colors"
                      >
                        <Facebook className="w-3.5 h-3.5 text-[var(--cv-accent)]" aria-hidden="true" />
                        <span>Facebook</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-xs sm:text-sm text-[#D6DAC4]/90 text-center">
              <p>{sec.leaveReviewNote[language]}</p>
              <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--cv-accent)] hover:underline font-semibold"
                >
                  <span>Google</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--cv-accent)] hover:underline font-semibold"
                >
                  <Facebook className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-xl border border-[var(--cv-sage)]/35 bg-[var(--cv-dark-card)]/95 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-11 h-11 rounded-lg bg-[var(--cv-primary)]/20 text-[var(--cv-accent)] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-xl sm:text-2xl text-white">
                  {language === 'es'
                    ? 'Consulta reseñas y trabajos recientes en nuestros perfiles oficiales'
                    : 'Read customer feedback & recent jobs on our official profiles'}
                </h3>
                <p className="text-sm text-[#D6DAC4]/90 leading-relaxed">
                  {language === 'es'
                    ? 'Visita el perfil de Google Business de Back 40 Mulching Service, LLC o la página de Facebook de Kyle Fringer en Crawfordville y Tallahassee.'
                    : 'Visit Back 40 Mulching Service, LLC on Google Business Profile or Facebook for verified client reviews across Crawfordville, Wakulla, and Tallahassee.'}
                </p>
              </div>
            </div>
            <p className="text-xs font-mono text-[var(--cv-accent)] shrink-0">
              Owner-Operated · {biz.cityState}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
