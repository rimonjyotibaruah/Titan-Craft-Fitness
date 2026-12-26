import { CORE_AMENITIES, SITE_CONFIG } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

export function FacilitiesSection() {
  return (
    <section id="facilities" className="scroll-mt-16 border-b border-[#E5E7EB] bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#B45309]">Training Floor & Amenities</p>
          <h2 className="text-balance font-display mt-2 text-3xl font-bold uppercase tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.75rem]">
            Built for Consistent Daily Training
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            Every zone at Titan Craft Fitness is laid out for space, safety, and hygiene so morning
            and evening rush hours never slow down your session.
          </p>
        </div>

        {/* Asymmetric 2-column Bento Grid using Images #2, #3, #4, #6 */}
        <div className="mt-10 grid gap-6 md:grid-cols-12">
          {/* Card 1: Weight Training (wider span) */}
          <article className="flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] md:col-span-7">
            <div className="h-64 w-full overflow-hidden bg-[#E5E7EB] sm:h-72 lg:h-[320px]">
              <ResilientImage
                src={SITE_CONFIG.images.weights.src}
                alt={SITE_CONFIG.images.weights.alt}
                fallbackLabel="Free Weights & Power Racks"
                className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-medium text-[#475569]">01. Strength Floor</p>
              <h3 className="font-display mt-1.5 text-2xl font-bold uppercase tracking-tight text-[#0F172A]">
                Weight Training & Power Racks
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Heavy-duty squat racks, Olympic barbells, calibrated bumper plates, benches, and
                full dumbbell runs with shock-absorbent rubber flooring.
              </p>
            </div>
          </article>

          {/* Card 2: Cardio & Functional Zone */}
          <article className="flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] md:col-span-5">
            <div className="h-64 w-full overflow-hidden bg-[#E5E7EB] sm:h-72 lg:h-[320px]">
              <ResilientImage
                src={SITE_CONFIG.images.cardio.src}
                alt={SITE_CONFIG.images.cardio.alt}
                fallbackLabel="Cardio & Functional Zone"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-medium text-[#475569]">02. Conditioning</p>
              <h3 className="font-display mt-1.5 text-2xl font-bold uppercase tracking-tight text-[#0F172A]">
                Cardio & Functional Zone
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Well-maintained treadmills, rowing machine, kettlebells, plyometric boxes, and open
                turf space for mobility and stamina drills.
              </p>
            </div>
          </article>

          {/* Card 3: Personal Coaching */}
          <article className="flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] md:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#E5E7EB] md:aspect-[16/11]">
              <ResilientImage
                src={SITE_CONFIG.images.coaching.src}
                alt={SITE_CONFIG.images.coaching.alt}
                fallbackLabel="Personal Coaching"
                className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-medium text-[#475569]">03. Guided Progress</p>
              <h3 className="font-display mt-1.5 text-2xl font-bold uppercase tracking-tight text-[#0F172A]">
                Personal Coaching & Form Checks
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Floor guidance for beginners and focused 1-on-1 coaching focused on safe lifting
                posture, steady overload, and injury prevention.
              </p>
            </div>
          </article>

          {/* Card 4: Hygiene & Everyday Amenities */}
          <article className="flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] md:col-span-7">
            <div className="grid h-full sm:grid-cols-12">
              <div className="sm:col-span-6">
                <ResilientImage
                  src={SITE_CONFIG.images.amenities.src}
                  alt={SITE_CONFIG.images.amenities.alt}
                  fallbackLabel="Changing Room & Amenities"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:col-span-6">
                <p className="text-xs font-medium text-[#475569]">04. Comfort & Hygiene</p>
                <h3 className="font-display mt-1.5 text-2xl font-bold uppercase tracking-tight text-[#0F172A]">
                  Everyday Essentials Included
                </h3>
                <dl className="mt-4 space-y-3 border-t border-[#E5E7EB] pt-4">
                  {CORE_AMENITIES.map((amenity) => (
                    <div key={amenity.id}>
                      <dt className="text-sm font-semibold text-[#0F172A]">{amenity.label}</dt>
                      <dd className="text-xs leading-relaxed text-[#475569]">{amenity.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </article>
        </div>

        {/* Community / Discipline feature band using Image #5 */}
        <div className="mt-10 overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#0F172A] text-white">
          <div className="grid items-stretch md:grid-cols-12">
            <div className="md:col-span-5">
              <ResilientImage
                src={SITE_CONFIG.images.community.src}
                alt={SITE_CONFIG.images.community.alt}
                fallbackLabel="Focused Training Community"
                className="aspect-[4/3] h-full w-full object-cover object-top"
              />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 md:col-span-7">
              <p className="text-sm font-medium text-[#EAB308]">Focused Local Community</p>
              <h3 className="text-balance font-display mt-2 text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
                Respectful Floor Culture From First Day to First Pull-Up
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                Students, working professionals, and first-time lifters from across Sonari and
                Charaideo train side by side. Morning batch opens sharp at 5:30 AM, evening batch
                runs until 10:00 PM. Sundays are reserved for rest and deep facility cleaning.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/15 pt-5 text-sm text-[#E2E8F0] tabular-nums">
                <span>Morning: 5:30 AM – 11:00 AM</span>
                <span>Evening: 4:00 PM – 10:00 PM</span>
                <span>Sunday: Closed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
