import Image from "next/image";

export default function MobileApp() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-10">
        <div className="overflow-hidden rounded-xl p-12 pb-0 bg-[#f4f1e9]">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            {/* Left */}
            <div className="">
              <h2 className="max-w-md text-5xl font-bold leading-tight">
                All your <span className="text-[#f5c42f]">finances</span>,
                <br />
                in one app.
              </h2>

              <p className="mt-8 max-w-md text-xl">
                Download our app for quick, secure, and easy access to your
                accounts.
              </p>

              <div className="mt-20 flex flex-wrap gap-5">
                <Image
                  src="/images/google-play.png"
                  alt="Google Play"
                  width={170}
                  height={50}
                />

                <Image
                  src="/images/app-store.png"
                  alt="App Store"
                  width={170}
                  height={50}
                />
              </div>
            </div>

            {/* Right */}
            <div className="flex pt-10 justify-center lg:justify-end">
              <Image
                src="/images/mobile-app-phone.png"
                alt="Mobile App"
                width={550}
                height={700}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}