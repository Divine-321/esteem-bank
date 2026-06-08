import Image from "next/image";

const businessCards = [
  {
    title: "Corporate Banking",
    image: "/images/corporate-banking.jpg",
    icon: "/images/corporate-banking-icon.png",
    description:
      "Elevate your enterprise with world-class corporate banking solutions.",
  },
  {
    title: "Trade Finance",
    image: "/images/trade-finance.jpg",
    icon: "/images/trade-finance-icon.png",
    description:
      "Facilitate seamless international trade with secure and reliable financing solutions.",
  },
];

export default function BusinessSolutions() {
  return (
    <section className="bg-[#c8c7dc] py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1fr_1.2fr_1.2fr] lg:px-8">
        <div>
          <div className="flex items-center gap-4">
            <h2 className="text-3xl font-bold text-[#000059]">
              Business Solution
            </h2>

            <Image
              src="/images/business-icon.png"
              alt="Business icon"
              width={36}
              height={36}
            />
          </div>

          <p className="mt-5 max-w-sm text-lg font-medium text-[#000059]">
            Empower your business with smart financial tools and reliable
            banking services. Manage payments, cash flow, and growth with ease
            and confidence.
          </p>

          <button className="mt-12 rounded-md bg-[#000059] px-8 py-4 font-semibold text-[#f5c42f]">
            Read more →
          </button>
        </div>

        {businessCards.map((card) => (
          <BusinessCard key={card.title} {...card} />
        ))}
      </div>
    </section>
  );
}

function BusinessCard({
  title,
  image,
  icon,
  description,
}: {
  title: string;
  image: string;
  icon: string;
  description: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-lg">
      <Image
        src={image}
        alt={title}
        width={560}
        height={560}
        className="h-[520px] w-full object-cover"
      />

      <div className="absolute bottom-6 left-4 right-4 rounded-lg bg-white p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl font-medium text-[#000059]">{title}</h3>

          <Image
            src={icon}
            alt={`${title} icon`}
            width={46}
            height={46}
            className="shrink-0 rounded-full object-cover"
          />
        </div>

        <p className="mt-3 text-sm font-semibold leading-relaxed text-[#000059]">
          {description}
        </p>

        <button className="mt-6 rounded-md bg-[#000059] px-7 py-3 text-sm font-semibold text-[#f5c42f]">
          Learn More
        </button>
      </div>
    </div>
  );
}