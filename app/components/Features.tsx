import { BarChart3, Boxes, CheckSquare } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <BarChart3 size={20} />,
      title: "Monitoring Stok Real-Time",
      desc: "Pantau ketersediaan barang secara langsung tanpa pengecekan manual. Data diperbarui otomatis sehingga informasi stok selalu akurat dan siap digunakan kapan saja.",
    },
    {
      icon: <Boxes size={20} />,
      title: "Manajemen Aset Terstruktur",
      desc: "Semua barang tersimpan dalam sistem yang rapi dan terorganisir. Proses pencatatan, pengelompokan, hingga pelacakan menjadi lebih mudah dan minim kesalahan.",
    },
    {
      icon: <CheckSquare size={20} />,
      title: "Proses Peminjaman Otomatis",
      desc: "Setiap transaksi barang tercatat secara sistematis dalam satu alur yang jelas. Mengurangi risiko kehilangan dan memastikan setiap aset dapat dilacak dengan mudah.",
    },
  ];

  return (
    <section className="bg-slate-900 text-white py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-xl font-semibold">
          Fitur Unggulan
        </h2>

        <p className="text-slate-400 mt-2 mb-12 text-sm">
          Solusi digital untuk pengelolaan aset yang lebih baik. Bekerja lebih cepat dengan data yang selalu terupdate.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-yellow-400 transition"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-yellow-400/20 text-yellow-400 rounded-md mb-4">
                {item.icon}
              </div>

              <h3 className="font-semibold mb-2">
                {item.title}
              </h3>

              <p className="text-slate-400 text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}