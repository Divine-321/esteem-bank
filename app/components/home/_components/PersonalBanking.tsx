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
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {accounts.map((account, i) => (
            <div
              key={i}
              className={`relative flex flex-col overflow-hidden rounded-2xl bg-[#23206f] p-8 text-white shadow-xl ${
                i === accounts.length - 1 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              {/* Background gif */}
              <Image
                src={account.backgroundImage}
                alt=""
                fill
                aria-hidden="true"
                className="pointer-events-none object-cover object-center opacity-20"
              />

              {/* Title — fixed height prevents misalignment when text wraps */}
              <div className="relative z-10">
                <h3 className="h-[72px] text-2xl font-medium leading-snug">
                  {account.titleParts.map((part, j) =>
                    part.gold ? (
                      <span key={j} className="text-[#F5C842]">{part.text}</span>
                    ) : (
                      <span key={j}>{part.text}</span>
                    )
                  )}
                </h3>

                {/* Description — fixed height so photo starts at same point */}
                <p className="h-[96px] text-sm font-semibold leading-relaxed text-white/90">
                  {account.description}
                </p>
              </div>

              {/* Photo */}
              <div className="relative z-10 mt-8 h-[280px] w-full shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={account.image}
                  alt={account.titleParts.map((p) => p.text).join("")}
                  fill
                  className="object-cover"
                />
              </div>

              {/* CTA */}
              <div className="relative z-10 mt-8">
                <button className="rounded-lg bg-[#F5C842] px-8 py-4 font-semibold text-black transition hover:opacity-90">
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