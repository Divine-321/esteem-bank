import Image from "next/image";

const items = [
  {
    title: "Esteem Online",
    image: "/images/esteem-online.jpg",
    description: (
      <>
        A secure online banking platform that gives you 24/7 access to your accounts,{" "}
        <span className="text-[#f5c42f]">transfers, payments, and banking services.</span>
      </>
    ),
  },
  {
    title: "Agency Banking",
    image: "/images/agency-banking.jpg",
    description: (
      <>
        Access essential banking services through authorized{" "}
        <span className="text-[#f5c42f]">
          agents in your community, making banking more accessible.
        </span>
      </>
    ),
  },
  {
    title: "Esteem Pay",
    image: "/images/esteem-pay.jpg",
    description: (
      <>
        Make seamless payments, transfer funds, and{" "}
        <span className="text-[#f5c42f]">
          pay bills anytime from a single digital platform.
        </span>
      </>
    ),
  },
];

function ArrowButton() {
  return (
    <button
      aria-label="Learn more"
      className="absolute bottom-4 right-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition hover:bg-white/30"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M7 17L17 7M17 7H7M17 7v10" />
      </svg>
    </button>
  );
}

export default function DigitalBanking() {
  return (
    <section className="bg-[#000059] py-20 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold">Digital Banking</h2>
          <p className="mt-4 text-base leading-relaxed text-white/80">
            Bank securely wherever you are.{" "}
            <span className="text-[#f5c42f]">
              Access accounts, transfer funds, pay bills,
            </span>{" "}
            and manage your finances with ease.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <div
              key={item.title}
              className={`flex flex-col ${
                i === items.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              {/* Title — fixed height prevents misalignment */}
              <h3 className="mb-5 h-[40px] text-2xl font-medium">{item.title}</h3>

              {/* Image */}
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={520}
                  height={430}
                  className="h-[380px] w-full object-cover transition duration-500 hover:scale-105"
                />
                <ArrowButton />
              </div>

              {/* Description — fixed height keeps spacing consistent */}
              <p className="mt-5 h-[72px] text-sm leading-relaxed text-white/80">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}