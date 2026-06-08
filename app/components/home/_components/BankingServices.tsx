import Image from "next/image";

const services = [
  {
    title: "CARDS",
    icon: "/images/cards-icon.png",
  },
  {
    title: "POS",
    icon: "/images/pos-icon.png",
  },
  {
    title: "Internet Banking",
    icon: "/images/internet-banking-icon.png",
  },
  {
    title: "USSD Code",
    icon: "/images/ussd-icon.png",
  },
  {
    title: "Customer Care",
    icon: "/images/customer-care-icon.png",
  },
  {
    title: "Fraud Report",
    icon: "/images/fraud-report-icon.png",
  },
];

export default function BankingServices() {
  return (
    <section className="relative bg-white py-20">
      <Image
        src="/images/banking-illustration.gif"
        alt="Banking illustration"
        width={250}
        height={150}
        className="absolute left-20 top-0 hidden opacity-26 md:block"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#000059]">
            Est<span className="text-[#f5c42f]">eem</span> Banking Services
          </h2>

          <p className="mt-5 font-semibold text-[#000059]">
            Access our most popular banking services
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="relative flex h-48 flex-col items-center justify-center rounded-lg bg-[#f3f3f8] p-6 text-center shadow-lg"
            >
              <Image
                src={service.icon}
                alt={service.title}
                width={80}
                height={80}
                className="object-contain"
              />

              <h3 className="mt-6 text-xl font-bold text-[#000059]">
                {service.title}
              </h3>

              <button className="absolute bottom-5 right-5 flex h-8 w-8 items-center justify-center rounded-full bg-[#000059] text-white">
                ›
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}