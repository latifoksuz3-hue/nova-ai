const features = [
  { icon: "📍", title: "Yakınımda", text: "Eczane, market, ATM ve daha fazlası" },
  { icon: "🚌", title: "Ulaşım", text: "Otobüs, metro ve tren bilgileri" },
  { icon: "🌤️", title: "Hava", text: "Anlık ve günlük hava durumu" },
  { icon: "✈️", title: "Seyahat", text: "Rota ve seyahat planlama" },
  { icon: "💰", title: "Bütçe", text: "Masraflarını planla" },
  { icon: "🤖", title: "AI Asistan", text: "Sorunu yaz, birlikte çözelim" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black px-6 py-8 text-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <h1 className="text-2xl font-bold tracking-widest">NOVA</h1>

        <button className="rounded-full border border-zinc-700 px-5 py-2 text-sm hover:bg-white hover:text-black">
          Giriş yap
        </button>
      </header>

      <section className="mx-auto flex max-w-4xl flex-col items-center pt-24 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-500">
          Kişisel yaşam asistanın
        </p>

        <h2 className="text-4xl font-bold leading-tight md:text-6xl">
          Bugün sana nasıl yardımcı olabilirim?
        </h2>

        <div className="mt-10 flex w-full max-w-2xl items-center rounded-3xl border border-zinc-700 bg-zinc-900 p-2">
          <input
            type="text"
            placeholder="Örnek: Yakındaki açık eczaneyi bul"
            className="w-full bg-transparent px-5 py-4 text-base outline-none"
          />

          <button className="rounded-2xl bg-white px-6 py-4 font-semibold text-black">
            Gönder
          </button>
        </div>
      </section>

      <section className="mx-auto mt-16 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <button
            key={feature.title}
            className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 text-left transition hover:-translate-y-1 hover:border-zinc-500"
          >
            <span className="text-3xl">{feature.icon}</span>
            <h3 className="mt-5 text-xl font-semibold">{feature.title}</h3>
            <p className="mt-2 text-sm text-zinc-500">{feature.text}</p>
          </button>
        ))}
      </section>
    </main>
  );
}