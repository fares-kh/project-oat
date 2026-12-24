import Image from "next/image";
import ConfigurableEmailInput from "@/components/landing/ConfigurableEmailInput";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const eventsEmailInput = {
  title: "Interested in our events packages?",
  subtitle:
    "Enter your email to receive more information about our catering services for events, corporate gatherings, and special occasions.",
  submitLabel: "Subscribe",
  adminSource: "About page events signup",
} as const;

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-brand-off-white font-sans">
      <Header />
      <main className="flex-1 py-16">
        <div className="container mx-auto px-6">
          <h1 className="mb-12 font-serif text-brand-primary-brown">
            About Us
          </h1>

          <div className="mx-auto mb-12 grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <div className="relative min-h-[400px] h-full w-full overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src="/about-me.jpg"
                  alt="Ellie - Founder of Ellie's Oats"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="rounded-2xl bg-background p-8 shadow-lg md:p-12 lg:col-span-2">
              <h2 className="mb-6 text-2xl font-bold text-brand-green md:text-3xl">
                Why Ellie&apos;s Oats was founded
              </h2>

              <div className="space-y-4 leading-relaxed text-text-dark">
                <p>
                  As a passionate gym-goer, our founder Ellie is big on fuelling
                  her body right—but she is also a massive foodie. The problem?
                  Most spots don&apos;t offer meals that feel both nourishing and
                  satisfying. So, Ellie&apos;s Oats was founded as a go-to spot
                  where nutritious meets delicious—without leaving us feeling
                  sluggish and off-track the next day. Why should a fuelling and
                  tasty meal be saved for only the weekend?
                </p>

                <p>
                  Healthy eating doesn&apos;t have to be boring. And socialising
                  doesn&apos;t have to mean throwing your goals out the window.
                  We&apos;re all about balance—fuel your body, enjoy your life,
                  and never settle for boring oats.
                </p>
              </div>
            </div>
          </div>

          <div className="mx-auto mb-12 grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="order-2 rounded-2xl bg-background p-8 shadow-lg md:p-12 lg:order-1 lg:col-span-2">
              <h2 className="mb-6 text-2xl font-bold text-brand-green md:text-3xl">
                A bit about our Founder
              </h2>

              <div className="space-y-4 leading-relaxed text-text-dark">
                <p>
                  After gaining a first-class Psychology Degree from the
                  University of Liverpool, I didn&apos;t really know what I wanted
                  to do with my life. I tried a couple of jobs including one which
                  was always portrayed as a &apos;life-long career&apos;. However,
                  I always wanted more than what my office-job had to offer.
                </p>

                <p>
                  It was on a solo trip to Australia (why does every life-changing
                  story start with that!) back in 2023 where I realised that there
                  was so much more to life than drinking every weekend & living
                  for short-term goals. The day I landed back in the UK, I got
                  myself an online coach and that&apos;s where the gym and
                  nutrition started to play a key role in my life.
                </p>

                <p>
                  In February 2025, I left my job and did a few months travelling
                  around Australia, Thailand & Vietnam (where my love of matcha
                  emerged). With no real plan and no job to come back to, I knew
                  this was the time I&apos;d been waiting for to start my own
                  business. My joint love of oats and wanting to fuel my fitness
                  goals merged together to create Ellie&apos;s Oats.
                </p>

                <p>
                  I started with my first pop-up market stall at Altrincham Market
                  in July 2025 - and since then the business has grown with loyal
                  customers, multiple stalls, events & deliveries. With special
                  thanks to my family for their support & constant help with the
                  never-ending list that comes with being a solo business owner!
                </p>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-1">
              <div className="relative min-h-[400px] h-full w-full overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src="/about-me-2.jpg"
                  alt="Ellie's Oats at market stall"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <div className="relative min-h-[400px] h-full w-full overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src="/about-me-3.jpg"
                  alt="Ellie's Oats products"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-background p-8 shadow-lg md:p-12 lg:col-span-2">
              <h2 className="mb-6 text-2xl font-bold text-brand-green md:text-3xl">
                What Ellie&apos;s Oats can offer
              </h2>

              <div className="space-y-6 leading-relaxed text-text-dark">
                <div>
                  <h3 className="mb-3 text-xl font-bold text-zinc-800">
                    Events
                  </h3>
                  <p>
                    At Ellie&apos;s Oats, we provide Oat Bowls and Matcha Lattes
                    for events where wellness and fuel are needed. Whether
                    that&apos;s a networking event, pilates studio opening day, an
                    office wellbeing morning or a fun-filled Hen Do.
                  </p>
                  <p className="mt-2">
                    To enquire about our packages, email us at{" "}
                    <a
                      href="mailto:elliesoats@hotmail.com"
                      className="font-medium text-brand-green hover:underline"
                    >
                      elliesoats@hotmail.com
                    </a>{" "}
                    or message via our Instagram page{" "}
                    <a
                      href="https://instagram.com/ellies.oats"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-brand-green hover:underline"
                    >
                      @ellies.oats
                    </a>
                    .
                  </p>
                </div>

                <div>
                  <h3 className="mb-3 text-xl font-bold text-zinc-800">
                    Deliveries
                  </h3>
                  <p>
                    Our Oat Bowls are available for delivery throughout most of
                    east Lancashire and Greater Manchester. Please navigate to the
                    ordering tab on this website to place your order.
                  </p>
                </div>

                <div>
                  <h3 className="mb-3 text-xl font-bold text-zinc-800">
                    Wholesale
                  </h3>
                  <p>
                    Do you own a Farm Shop or local Market? We&apos;d love to have
                    our Oat Bowls stocked in your store. To find out about our
                    wholesale prices, please email us at{" "}
                    <a
                      href="mailto:elliesoats@hotmail.com"
                      className="font-medium text-brand-green hover:underline"
                    >
                      elliesoats@hotmail.com
                    </a>{" "}
                    or message via our Instagram page{" "}
                    <a
                      href="https://instagram.com/ellies.oats"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-brand-green hover:underline"
                    >
                      @ellies.oats
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <ConfigurableEmailInput {...eventsEmailInput} />

      <Footer />
    </div>
  );
}