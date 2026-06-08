import Image from "next/image";

type Account = {
  titleParts: { text: string; gold?: boolean }[];
  image: string;
  backgroundImage: string;
  description: string;
};

const accounts: Account[] = [
  {
    titleParts: [
      { text: "Current Account (Qard " },
      { text: "حسن قرض)", gold: true },
    ],
    image: "/images/current-account.jpg",
    backgroundImage: "/images/current-account-bg.gif",
    description:
      "Enjoy flexible banking with easy access to your funds, unlimited transactions, and convenient payment solutions for your daily financial needs.",
  },
  {
    titleParts: [
      { text: "Savings", gold: true },
      { text: " Account" },
    ],
    image: "/images/savings-account.jpg",
    backgroundImage: "/images/savings-account-bg.gif",
    description:
      "Save money securely while earning interest on your deposits. Enjoy easy access to your funds whenever you need them.",
  },
  {
    titleParts: [
      { text: "Esteem Bank " },
      { text: "kids", gold: true },
      { text: " Account" },
    ],
    image: "/images/kids-account.jpg",
    backgroundImage: "/images/kids-account-bg.gif",
    description:
      "Save money securely while earning interest on your deposits. Enjoy easy access to your funds whenever you need them.",
  },
];

export default function PersonalBanking() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#000059]">Personal Banking</h2>
          <p className="mt-4 font-semibold text-[#000059]">
            Access personalized banking solutions that help you{" "}
            <span className="text-[#f5c42f]">save, spend,</span> and{" "}
            <span className="text-[#f5c42f]">grow.</span>
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {accounts.map((account, i) => (
            <div
              key={i}
              className="relative flex flex-col overflow-hidden rounded-2xl bg-[#24206f] p-8 text-white shadow-xl"
            >
              {/* Background gif */}
              <Image
                src={account.backgroundImage}
                alt=""
                fill
                aria-hidden="true"
                className="pointer-events-none object-cover object-center opacity-20"
              />

              {/* Title + description */}
              <div className="relative z-10">
                <h3 className="text-2xl font-medium leading-snug">
                  {account.titleParts.map((part, j) =>
                    part.gold ? (
                      <span key={j} className="text-[#f5c42f]">{part.text}</span>
                    ) : (
                      <span key={j}>{part.text}</span>
                    )
                  )}
                </h3>
                <p className="mt-4 h-[72px] text-sm leading-relaxed text-white/80">
                  {account.description}
                </p>
              </div>

              {/* Photo */}
              <div className="relative z-10 mt-8 h-[220px] w-full shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={account.image}
                  alt={account.titleParts.map((p) => p.text).join("")}
                  fill
                  className="object-cover"
                />
              </div>

              {/* CTA */}
              <div className="relative z-10 mt-8">
                <button className="rounded-md bg-[#f5c42f] px-8 py-3 font-semibold text-[#000059] transition hover:opacity-90">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}