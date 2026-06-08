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
    <section className="bg-white py-12 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <h2 className="text-2xl font-bold text-[#000066] sm:text-3xl lg:text-4xl">
            Our Solutions
          </h2>

          <p className="mt-4 text-sm font-semibold text-[#000066] sm:mt-6 sm:text-base">
            Everything you need to manage, grow, and protect your finances.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {solutions.map((item, index) => (
            <div
              key={index}
              className="relative min-h-[220px] overflow-hidden rounded-xl border border-[#efd89a] bg-white p-5 sm:min-h-[230px] lg:p-6"
            >
              <Image
                src={item.bg}
                alt=""
                fill
                className="pointer-events-none object-contain object-center opacity-10"
              />

              <div className="relative z-10 flex min-h-[180px] flex-col sm:min-h-[185px]">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={46}
                  height={46}
                  className="mb-6 h-8 w-8 object-contain sm:h-9 sm:w-9"
                />

                <h3 className="mb-3 text-sm font-bold text-[#000066] sm:text-base">
                  {item.title}
                </h3>

                <p className="max-w-[260px] text-sm leading-5 text-[#000066]">
                  {item.description}
                </p>

                <button className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border border-[#000066] text-[#000066] transition hover:bg-[#000066] hover:text-white sm:h-9 sm:w-9">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}