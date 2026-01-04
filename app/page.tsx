"use client";
import { useState, useEffect, useRef } from "react";

// 1. DATASET INTENT
const INTENT_DATASET = [
  {
    intent: "salam",
    keywords: ["halo", "hi", "hey", "pagi", "siang", "sore", "malam", "assalamualaikum", "test"],
    responses: ["Halo juga Kak! Selamat datang di Nadara Fashion. Ada yang bisa kami bantu hari ini? 😊", "Hai Kak! Senang melihat Anda di sini. Mau cari koleksi baju terbaru?"],
    nextOptions: ["Lihat Menu", "Tanya Harga"]
  },
  {
    intent: "menu",
    keywords: ["menu", "daftar menu", "kategori", "produk", "jual", "pilihan produk", "mau lihat produk", "utama"],
    responses: ["Tentu! Ini beberapa kategori produk unggulan kami di Nadara Fashion. Silakan dipilih ya Kak: ✨"],
    nextOptions: ["Kaos", "Kemeja", "Gamis", "Dres"]
  },
  {
    intent: "kaos",
    keywords: ["kaos", "kaus", "kaos oblong"],
    responses: ["Untuk Kaos, kami punya koleksi bahan katun premium nih Kak:\n• Kaos Polos: Rp 35.000\n• Kaos Bermotif: Rp 50.000\n\nBahannya adem banget buat harian! 😍"],
    nextOptions: ["Kemeja", "Gamis", "Dres", "Menu Utama"]
  },
  {
    intent: "kemeja",
    keywords: ["kemeja", "hem", "formal", "kantor"],
    responses: ["Kemeja kami cocok buat acara formal atau kerja Kak:\n• Polos Lengan Panjang: Rp 75.000\n• Polos Lengan Pendek: Rp 65.000\n• Lengan Panjang Bermotif: Rp 100.000\n• Lengan Pendek Bermotif: Rp 80.000"],
    nextOptions: ["Kaos", "Gamis", "Dres", "Menu Utama"]
  },
  {
    intent: "gamis",
    keywords: ["gamis", "muslimah", "syari", "jubah"],
    responses: ["Gamis Nadara menggunakan bahan yang jatuh dan tidak terawang:\n• Gamis Polos: Rp 150.000\n• Gamis Bermotif: Rp 250.000"],
    nextOptions: ["Kaos", "Kemeja", "Dres", "Menu Utama"]
  },
  {
    intent: "dres",
    keywords: ["dres", "dress", "gaun", "pesta"],
    responses: ["Dres cantik buat kondangan atau hangout:\n• Dres Panjang: Rp 300.000\n• Dres Pendek: Rp 400.000"],
    nextOptions: ["Kaos", "Kemeja", "Gamis", "Menu Utama"]
  },
  {
    intent: "terimakasih",
    keywords: ["terima kasih", "thanks", "makasih", "suwun", "oke", "sip"],
    responses: ["Sama-sama Kak! Senang bisa membantu. Jangan ragu buat tanya lagi ya! 💖", "Siap Kak, happy shopping! Kabari kalau ada yang cocok ya. 😊"],
    nextOptions: ["Menu Utama"]
  },
  {
    intent: "fallback",
    keywords: [],
    responses: ["Maaf Kak, aku kurang paham maksudnya. Bisa pilih menu di bawah atau tanya soal produk kami?"],
    nextOptions: ["Menu Utama", "Kaos", "Kemeja"]
  }
];

export default function Home() {
  const [messages, setMessages] = useState([
    { 
      role: "bot", 
      text: "Halo Kak! ✨ Selamat datang di Nadara Fashion. Ada yang bisa dibantu?",
      options: ["Lihat Menu", "Kaos", "Kemeja"] 
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getNlpResponse = (userInput: string) => {
    const cleanInput = userInput.toLowerCase();
    let bestMatch = { intent: "fallback", score: 0 };

    INTENT_DATASET.forEach(item => {
      let currentScore = 0;
      item.keywords.forEach(keyword => {
        if (cleanInput.includes(keyword)) {
          currentScore += 1;
        }
      });

      if (currentScore > bestMatch.score) {
        bestMatch = { intent: item.intent, score: currentScore };
      }
    });

    const result = INTENT_DATASET.find(i => i.intent === bestMatch.intent) || INTENT_DATASET[INTENT_DATASET.length - 1];
    const randomResponse = result.responses[Math.floor(Math.random() * result.responses.length)];

    return { text: randomResponse, options: result.nextOptions };
  };

  const handleProcess = (input: string) => {
    setTimeout(() => {
      const response = getNlpResponse(input);
      setMessages((prev) => [...prev, { role: "bot", text: response.text, options: response.options }]);
    }, 600);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-rose-50 p-4 font-sans text-slate-800">
      <div className="flex flex-col w-full max-w-md h-[650px] bg-white rounded-2xl shadow-2xl overflow-hidden border border-red-100">
        
        <header className="py-4 text-center bg-red-800 text-white shadow-md">
          <h1 className="text-lg font-bold">Nadara Smart Bot 🛍️</h1>
          <p className="text-xs opacity-80">Online | AI-Powered Interaction</p>
        </header>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-red-50/30">
          {messages.map((msg, index) => (
            <div key={index} className="flex flex-col space-y-2">
              <div className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm shadow-sm whitespace-pre-line ${
                  msg.role === "user" 
                  ? "bg-red-600 text-white rounded-tr-none" 
                  : "bg-white text-gray-800 border border-red-200 rounded-tl-none"
                }`}>
                  {msg.text}
                </div>
              </div>

              {msg.role === "bot" && msg.options && index === messages.length - 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {msg.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleProcess(option)}
                      className="bg-white border border-red-400 text-red-700 px-4 py-2 rounded-full text-xs font-semibold hover:bg-red-700 hover:text-white transition-all shadow-sm"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <form 
          onSubmit={(e) => { 
            e.preventDefault(); 
            if(inputValue.trim()) { 
              handleProcess(inputValue); 
              setInputValue(""); 
            } 
          }}
          className="p-3 bg-white border-t border-red-100 flex gap-2"
        >
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Tulis pesan..." 
            className="flex-1 bg-gray-100 border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-red-500 outline-none"
          />
          <button type="submit" className="bg-red-700 text-white p-2 rounded-full hover:bg-red-800 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}