import Image from "next/image";
import { ArrowRight } from "lucide-react";

const solutions = [
  {
    title: "INDIVIDUAL ACCOUNT",
    description:
      "Esteem Savings Account designed specifically to meet the requirements of customers.",
    icon: "/images/individual-icon.png",
    bg: "/images/individual-bg.gif",
  },
  {
    title: "E-BANKING",
    description:
      "Esteem Mobile is a secure and highly robust platform that allows our customer to carry out their transactions.",
    icon: "/images/ebanking-icon.png",
    bg: "/images/ebanking-bg.gif",
  },
  {
    title: "CORPORATE BANKING",
    description:
      "Enjoy quick and easy processing with Zero COT. This account operates under the principle of Qard Non interest Loan.",
    icon: "/images/corporate-icon.png",
    bg: "/images/corporate-bg.gif",
  },
  {
    title: "FINANCING",
    description:
      "Access Sharia-compliant financing for your business or personal needs.",
    icon: "/images/financing-icon.png",
    bg: "/images/financing-bg.gif",
  },
];

export default function SolutionsSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-[#000066] sm:text-4xl">
            Our Solutions
          </h2>
          <p className="mt-4 text-base font-semibold text-[#000066]">
            Everything you need to manage, grow, and protect your finances.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {solutions.map((item, index) => (
            <div
              key={index}
              className="relative min-h-[320px] overflow-hidden rounded-2xl border border-[#efd89a] bg-white p-8"
            >
              <Image
                src={item.bg}
                alt=""
                fill
                className="pointer-events-none object-contain object-center opacity-10"
              />

              <div className="relative z-10 flex h-full min-h-[260px] flex-col">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={56}
                  height={56}
                  className="mb-8 h-12 w-12 object-contain"
                />

                <h3 className="mb-4 text-base font-bold text-[#000066]">
                  {item.title}
                </h3>

                <p className="text-sm leading-6 text-[#000066]">
                  {item.description}
                </p>

                <button className="absolute bottom-0 right-0 flex h-10 w-10 items-center justify-center rounded-full border border-[#000066] text-[#000066] transition hover:bg-[#000066] hover:text-white">
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}