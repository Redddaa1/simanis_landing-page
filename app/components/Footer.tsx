export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400">
      <div className="max-w-6xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <h3 className="text-white font-semibold text-lg mb-3">
              SIMANIS
            </h3>
            <p className="text-sm">
              Sistem manajemen inventaris modern untuk membantu perusahaan
              mengelola aset dengan lebih efisien dan terstruktur.
            </p>
          </div>

          <div>
            <h4 className="text-white font-medium mb-3">
              Navigasi
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-yellow-400 transition cursor-pointer">
                Beranda
              </li>
              <li className="hover:text-yellow-400 transition cursor-pointer">
                Fitur
              </li>
              <li className="hover:text-yellow-400 transition cursor-pointer">
                Tentang
              </li>
              <li className="hover:text-yellow-400 transition cursor-pointer">
                Kontak
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-3">
              Kontak
            </h4>
            <p className="text-sm">Email: info@simanis.id</p>
            <p className="text-sm">Telp: +62 812 3456 7890</p>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-xs">
          © {new Date().getFullYear()} SIMANIS. All rights reserved.
        </div>

      </div>
    </footer>
  );
}