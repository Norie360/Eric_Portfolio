import Image from "next/image";

const PARTNERS = [
  {
    name: "Wheelchair Swings",
    src: "/partners/wheelchair-swings.png",
    width: 360,
    height: 140,
  },
  {
    name: "Marshall Medical Centers",
    src: "/partners/marshall-medical.png",
    width: 360,
    height: 200,
  },
  {
    name: "Rancho Research Institute",
    src: "/partners/rancho-research-institute.png",
    width: 360,
    height: 120,
  },
  {
    name: "Paralyzed Veterans of America",
    src: "/partners/paralyzed-veterans-america.png",
    width: 360,
    height: 140,
  },
] as const;

export function PartnersSection() {
  return (
    <section
      id="partners"
      className="border-t border-neutral-200 bg-white px-5 py-16 text-neutral-900 sm:px-8 md:py-20 xl:px-12 2xl:px-16 min-[1800px]:px-20"
      aria-labelledby="partners-heading"
    >
      <div className="mx-auto w-full max-w-5xl xl:max-w-6xl 2xl:max-w-7xl min-[1800px]:max-w-[90rem]">
        <p className="mb-3 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-neutral-500 xl:text-xs">
          Collaborations
        </p>
        <h2
          id="partners-heading"
          className="font-display text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl xl:text-5xl 2xl:text-6xl"
        >
          Partnerships
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-600 xl:max-w-2xl xl:text-base 2xl:max-w-3xl 2xl:text-lg">
          Organizations we have been proud to work alongside—healthcare,
          research, veterans, and accessible recreation.
        </p>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 border-t border-neutral-200 pt-12 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4 lg:gap-8 xl:gap-10 2xl:gap-12">
          {PARTNERS.map((partner) => (
            <li
              key={partner.name}
              className="flex min-h-[5.5rem] items-center justify-center lg:min-h-[6.5rem] xl:min-h-[7rem] 2xl:min-h-[7.5rem]"
            >
              <Image
                src={partner.src}
                alt={partner.name}
                width={partner.width}
                height={partner.height}
                className="max-h-16 w-auto max-w-[min(100%,14rem)] object-contain object-center sm:max-h-20 lg:max-h-24 xl:max-h-28 2xl:max-h-32"
                sizes="(max-width: 1024px) 42vw, (max-width: 1536px) 22vw, 18vw"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
