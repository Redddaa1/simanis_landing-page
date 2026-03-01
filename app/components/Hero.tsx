import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-slate-900 text-white py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <h1 className="text-4xl font-bold leading-tight">
            Solusi Manajemen <br />
            Inventaris yang Lebih{" "}
            <span className="text-yellow-400">
              Efisien
            </span>{" "}
            &{" "}
            <span className="text-yellow-400">
                  Terstruktur
            </span>
           
          </h1>

          <p className="text-slate-400 mt-6">
            Permudah pengelolaan aset dan stok barang melalui satu platform digital yang terpusat. memungkinkan monitoring ketersediaan barang, pelacakan riwayat transaksi, serta pembuatan laporan secara cepat dan praktis. Dengan tampilan yang intuitif dan sistem yang aman, pengelolaan inventaris menjadi lebih rapi dan minim kesalahan.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-yellow-400 text-black px-5 py-2.5 rounded-md font-semibold hover:bg-yellow-300 transition">
              Coba gratis
            </button>

            <button className="border border-slate-500 px-5 py-2.5 rounded-md hover:border-yellow-400 transition">
              Lihat demo
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <Image
            src="/dashboard.png"
            alt="Dashboard"
            width={450}
            height={300}
            className="rounded-xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}