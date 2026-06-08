import Image from "next/image";

export default function Newsletter() {
  return (
    <section className="bg-[#f5f5fb] py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left */}
          <div>
            <h2 className="text-4xl font-bold">
              Stay in the loop
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-relaxed">
              Join our newsletter and stay connected with the latest bank
              update, expert advice, and tools to boost your finance.
            </p>

            <div className="mt-14 flex flex-col gap-4 md:flex-row">
              <div className="flex h-14 flex-1 items-center rounded-md border border-[#000059] bg-white px-4">
                <span className="mr-3">✉</span>

                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full bg-transparent outline-none"
                />
              </div>

              <button className="h-14 rounded-md bg-[#000059] px-10 font-medium text-[#f5c42f] shadow-lg">
                Subscribe
              </button>
            </div>

            <p className="mt-14 max-w-xl text-base">
              You agree to the{" "}
              <span className="text-[#f5c42f] underline">
                terms of service
              </span>
              <br />
              You'll receive the latest updates and tips.
              Unsubscribe anytime.
            </p>

            <button className="mt-6 font-semibold underline">
              Unsubscribe
            </button>
          </div>

          {/* Right */}
          <div className="flex justify-center lg:justify-end">
            <Image
              src="/images/newsletter-illustration.png"
              alt="Newsletter"
              width={600}
              height={400}
            />
          </div>
        </div>
      </div>
    </section>
  );
}