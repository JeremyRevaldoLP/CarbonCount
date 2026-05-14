import { useState } from "react";
import "../styles/tips.css";
import { FaLeaf, FaBicycle, FaPlug, FaUtensils } from "react-icons/fa";

const tipsData = [
  {
    id: 1,
    title: "Gunakan Transportasi Ramah Lingkungan",
    category: "Transportasi",
    icon: <FaBicycle />,
    content: "Gunakan sepeda, jalan kaki, atau transportasi umum untuk mengurangi emisi karbon harianmu.",
  },
  {
    id: 2,
    title: "Periksa Tekanan Ban Secara Rutin",
    category: "Transportasi",
    icon: <FaBicycle />,
    content: "Ban yang kurang tekanan memperbesar konsumsi bahan bakar. Pastikan tekanan ban sesuai standar.",
  },
  {
    id: 3,
    title: "Kurangi Konsumsi Daging Merah",
    category: "Makanan",
    icon: <FaUtensils />,
    content: "Produksi daging merah menghasilkan emisi gas rumah kaca yang tinggi. Konsumsi nabati beberapa kali seminggu bisa membantu.",
  },
  {
    id: 4,
    title: "Pilih Makanan Lokal dan Musiman",
    category: "Makanan",
    icon: <FaUtensils />,
    content: "Makanan lokal membutuhkan transportasi lebih sedikit. Pilih produk lokal untuk mengurangi emisi.",
  },
  {
    id: 5,
    title: "Cabut Peralatan Listrik yang Tidak Dipakai",
    category: "Listrik",
    icon: <FaPlug />,
    content: "Peralatan yang tetap dicolok akan menyedot listrik diam-diam. Cabut saat tidak digunakan untuk hemat energi.",
  },
  {
    id: 6,
    title: "Gunakan Lampu LED Hemat Energi",
    category: "Listrik",
    icon: <FaPlug />,
    content: "Lampu LED menggunakan energi lebih sedikit dan lebih tahan lama.",
  },
  {
    id: 7,
    title: "Tanam Pohon di Sekitar Rumah",
    category: "Umum",
    icon: <FaLeaf />,
    content: "Pohon menyerap CO₂ dan membantu menurunkan suhu lingkungan. Ini cara alami untuk bantu bumi.",
  },
  {
    id: 8,
    title: "Kurangi Pemakaian Plastik Sekali Pakai",
    category: "Umum",
    icon: <FaLeaf />,
    content: "Produksi dan pembuangan plastik berkontribusi besar terhadap emisi karbon. Gunakan alternatif yang bisa digunakan kembali.",
  },
];

function Tips() {
  const [openTipId, setOpenTipId] = useState(null);

  const toggleTip = (id) => {
    setOpenTipId(openTipId === id ? null : id);
  };

  return (
    <div className="tips-page">
      <h2 className="tips-title">Tips Mengurangi Emisi Karbon</h2>
      <p className="tips-subtitle">Lakukan perubahan kecil untuk dampak besar.</p>

      <div className="tips-container">
        {tipsData.map((tip) => (
          <div
            key={tip.id}
            className={`tip-card ${openTipId === tip.id ? "expanded" : ""}`}
            onClick={() => toggleTip(tip.id)}
          >
            <div className="tip-header">
              <div className="tip-icon">{tip.icon}</div>
              <h4 className="tip-title">{tip.title}</h4>
            </div>
            {openTipId === tip.id && (
              <div className="tip-content-wrapper">
                <p className="tip-content">{tip.content}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tips;
