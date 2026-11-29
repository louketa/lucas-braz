import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { ArrowLeft, Camera, CheckCheck, FileSpreadsheet, Mail, Mic, MoreVertical, Paperclip, Phone, Smile, Video, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// Cores fixas (WhatsApp / Excel): a demo nao segue o tema do site
const copy = {
  pt: {
    tag: 'Demonstração · negócio fictício',
    title: 'Seu WhatsApp anota o pedido enquanto você trabalha',
    sub: 'O cliente manda mensagem, o robô responde e o pedido cai na planilha e o aviso chega no seu e-mail. Sem copiar nada na mão.',
    shop: 'Doces da Ana',
    online: 'online',
    typing: 'digitando...',
    today: 'HOJE',
    input: 'Mensagem',
    chat: [
      [true, 'Oi! Tem bolo de pote pra sábado?'],
      [false, 'Tem sim! Quantos e qual sabor?'],
      [true, '6 de ninho com morango'],
      [false, '6 potes, sábado, R$ 72,00. Confirma?'],
      [true, 'Confirmo!'],
      [false, 'Anotado!'],
    ],
    file: 'Pedidos.xlsx',
    head: ['Cliente', 'Item', 'Dia', 'Total'],
    rows: [
      ['Carlos', '2x brigadeiro', 'Quinta', 'R$ 24,00'],
      ['Júlia', '4x prestígio', 'Sexta', 'R$ 48,00'],
    ],
    row: ['Marina', '6x ninho', 'Sábado', 'R$ 72,00'],
    waiting: 'Aguardando pedido...',
    filling: 'Preenchendo sozinho...',
    saved: 'Pedido salvo',
    mail: {
      inbox: 'Caixa de entrada', now: 'agora', from: 'Robô de pedidos', subject: 'Novo pedido: Marina, R$ 72,00',
      preview: '6x ninho com morango para sábado. Já está na planilha.',
      old: [['Fornecedor', 'Nota fiscal do mês'], ['Banco', 'Seu extrato está disponível']],
    },
    cta: 'Quero isso no meu negócio',
    msg: 'Oi Lucas! Vi a demonstração no site e quero uma automação no meu negócio.',
  },
  en: {
    tag: 'Demo · fictional business',
    title: 'Your WhatsApp takes the order while you work',
    sub: 'The customer texts, the bot replies and the order lands in your spreadsheet and you get an email. Nothing copied by hand.',
    shop: "Ana's Sweets",
    online: 'online',
    typing: 'typing...',
    today: 'TODAY',
    input: 'Message',
    chat: [
      [true, 'Hi! Any jar cakes for Saturday?'],
      [false, 'Yes! How many and which flavor?'],
      [true, '6 strawberry cream'],
      [false, '6 jars, Saturday, R$ 72.00. Confirm?'],
      [true, 'Confirmed!'],
      [false, 'Noted!'],
    ],
    file: 'Orders.xlsx',
    head: ['Client', 'Item', 'Day', 'Total'],
    rows: [
      ['Carlos', '2x chocolate', 'Thu', 'R$ 24.00'],
      ['Julia', '4x coconut', 'Fri', 'R$ 48.00'],
    ],
    row: ['Marina', '6x strawberry', 'Sat', 'R$ 72.00'],
    waiting: 'Waiting for an order...',
    filling: 'Filling itself...',
    saved: 'Order saved',
    mail: {
      inbox: 'Inbox', now: 'now', from: 'Order bot', subject: 'New order: Marina, R$ 72.00',
      preview: '6x strawberry cream for Saturday. Already in the spreadsheet.',
      old: [['Supplier', 'This month invoice'], ['Bank', 'Your statement is ready']],
    },
    cta: 'I want this for my business',
    msg: 'Hi Lucas! I saw the demo on your site and I want an automation for my business.',
  },
};

const TICK = 60;
const CHAR_MS = 55;

// Linha do tempo: o cliente digita no campo, o robo mostra "digitando"
const buildTimeline = (chat) => {
  let at = 400;
  return chat.map(([mine, text]) => {
    const start = at;
    const sent = start + (mine ? text.length * 45 + 300 : 1500);
    at = sent + 800;
    return { mine, text, start, sent };
  });
};

const Dots = ({ t }) => (
  <div className="self-start bg-white rounded-lg rounded-tl-none px-3 py-3 shadow-sm flex gap-1">
    {[0, 1, 2].map((i) => {
      const up = Math.floor(t / 220) % 3 === i;
      return <span key={i} className="w-2 h-2 rounded-full bg-[#667781]" style={{ opacity: up ? 1 : 0.35, transform: `translateY(${up ? -3 : 0}px)` }} />;
    })}
  </div>
);

const AutomationDemo = () => {
  const { language } = useLanguage();
  const c = copy[language] || copy.pt;
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.25 });
  const [t, setT] = useState(0);

  const timeline = buildTimeline(c.chat);
  const sheetStart = timeline[timeline.length - 1].sent + 300;
  const sheetChars = c.row.join('').length;
  const sheetEnd = sheetStart + sheetChars * CHAR_MS;
  const mailAt = sheetEnd + 900;
  const loop = mailAt + 5000;

  // so anima com a secao na tela, para o visitante ver desde o comeco
  useEffect(() => {
    if (!inView) return undefined;
    const id = setInterval(() => setT((v) => (v + TICK) % loop), TICK);
    return () => clearInterval(id);
  }, [inView, loop]);

  const sent = timeline.filter((m) => t >= m.sent);
  const current = timeline.find((m) => t >= m.start && t < m.sent);
  const botTyping = current && !current.mine;
  const draft = current?.mine ? current.text.slice(0, Math.floor((t - current.start) / 45)) : '';

  const typed = Math.max(0, Math.floor((t - sheetStart) / CHAR_MS));
  // posicao de cada celula na sequencia de digitacao
  const offsets = c.row.map((_, i) => c.row.slice(0, i).join('').length);
  const cells = c.row.map((value, i) => value.slice(0, Math.max(0, typed - offsets[i])));
  const active = t >= sheetStart ? c.row.findIndex((value, i) => typed < offsets[i] + value.length) : -1;
  const status = t < sheetStart ? c.waiting : t < sheetEnd ? c.filling : `✔ ${c.saved}`;
  const newRow = c.rows.length + 2;
  const mailed = t >= mailAt;

  return (
    <section id="automation" className="min-h-screen pt-20 pb-24 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-6">
          <span className="font-mono text-xs text-[#25d366] border border-[#25d366]/40 rounded-full px-3 py-1">{c.tag}</span>
          <h1 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-2">{c.title}</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">{c.sub}</p>
        </div>

        <div className="grid lg:grid-cols-[340px_1fr] gap-10 items-center justify-items-center">
          {/* celular */}
          <div className="w-full max-w-[340px] rounded-[2.75rem] bg-black p-[10px] border border-gray-700 shadow-2xl">
            <div className="relative rounded-[2.2rem] overflow-hidden flex flex-col h-[clamp(500px,calc(100vh-17rem),640px)] text-[#111b21]">
              <div className="bg-[#008069] text-white">
                <div className="flex justify-between items-center px-6 pt-2 text-[11px] font-semibold">
                  <span>14:32</span>
                  <span className="w-20 h-5 bg-black rounded-full" />
                  <span>5G ▮</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2">
                  <ArrowLeft className="w-5 h-5 shrink-0" />
                  <span className="w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-lg shrink-0">🧁</span>
                  <div className="min-w-0 flex-1 leading-tight">
                    <p className="font-semibold truncate">{c.shop}</p>
                    <p className="text-[11px] text-white/80">{botTyping ? c.typing : c.online}</p>
                  </div>
                  <Video className="w-5 h-5 shrink-0" />
                  <Phone className="w-4 h-4 shrink-0" />
                  <MoreVertical className="w-5 h-5 shrink-0" />
                </div>
              </div>

              <div
                className="flex-1 min-h-0 overflow-hidden flex flex-col justify-end gap-1.5 px-3 py-3 bg-[#efeae2]"
                style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/chat-wallpaper.svg)` }}
              >
                <span className="self-center bg-white/90 rounded-md px-2 py-0.5 text-[11px] text-[#54656f] shadow-sm mb-1">{c.today}</span>
                {sent.map((m, i) => (
                  <div
                    key={m.text}
                    className={`max-w-[85%] rounded-lg px-2.5 py-1.5 text-[13.5px] leading-snug shadow-sm ${
                      m.mine ? 'self-end bg-[#d9fdd3] rounded-tr-none' : 'self-start bg-white rounded-tl-none'
                    }`}
                  >
                    {m.text}
                    <span className="float-right ml-2 mt-1.5 flex items-center gap-0.5 text-[10px] text-[#667781]">
                      14:3{Math.floor(i / 2)}
                      {m.mine && <CheckCheck className={`w-3.5 h-3.5 ${t >= m.sent + 500 ? 'text-[#53bdeb]' : ''}`} />}
                    </span>
                  </div>
                ))}
                {botTyping && <Dots t={t} />}
              </div>

              <div className="flex items-end gap-1.5 px-2 pb-4 pt-1.5 bg-[#efeae2]">
                <div className="flex-1 min-w-0 flex items-center gap-2 bg-white rounded-3xl px-3 py-2 text-[#8696a0] text-sm shadow-sm">
                  <Smile className="w-5 h-5 shrink-0" />
                  <span className={`flex-1 min-w-0 truncate ${draft ? 'text-[#111b21]' : ''}`}>{draft ? `${draft}|` : c.input}</span>
                  <Paperclip className="w-4 h-4 shrink-0" />
                  {!draft && <Camera className="w-4 h-4 shrink-0" />}
                </div>
                <span className="w-10 h-10 rounded-full bg-[#00a884] text-white flex items-center justify-center shrink-0">
                  {draft ? <Send className="w-4 h-4" /> : <Mic className="w-5 h-5" />}
                </span>
              </div>
            </div>
          </div>

          {/* planilha */}
          <div className="w-full min-w-0 flex flex-col gap-5">
            <div className="rounded-xl overflow-hidden bg-white text-[#222] shadow-2xl">
              <div className="flex items-center gap-2 bg-[#107c41] text-white px-4 py-2.5 text-sm font-semibold">
                <FileSpreadsheet className="w-4 h-4" /> {c.file} - Excel
              </div>
              <div className="flex items-center gap-3 px-3 py-1.5 bg-[#f3f2f1] border-b border-[#d4d4d4] text-xs font-mono">
                <span className="bg-white border border-[#d4d4d4] px-2">{String.fromCharCode(65 + Math.max(active, 0))}{newRow + 1}</span>
                <span className="italic text-[#666]">fx</span>
                <span className="truncate">{active >= 0 ? cells[active] : ''}</span>
              </div>
              <table className="w-full table-fixed border-collapse text-[11px] sm:text-sm">
                <colgroup>
                  <col className="w-7" />
                  <col className="w-[22%]" />
                  <col />
                  <col className="w-[19%]" />
                  <col className="w-[22%]" />
                </colgroup>
                <tbody>
                  <tr className="bg-[#f3f2f1] text-[#555] text-center">
                    {['', 'A', 'B', 'C', 'D'].map((h) => <td key={h} className="border border-[#d4d4d4] py-0.5">{h}</td>)}
                  </tr>
                  {[c.head, ...c.rows, cells, ['', '', '', '']].map((row, r) => (
                    <tr key={r} className={r === 0 ? 'font-bold bg-[#e2efda]' : r === newRow - 1 && t >= sheetEnd ? 'bg-[#fff2cc]' : ''}>
                      <td className="border border-[#d4d4d4] bg-[#f3f2f1] text-center text-[#555]">{r + 1}</td>
                      {row.map((v, i) => (
                        <td
                          key={i}
                          className={`border border-[#d4d4d4] px-1.5 h-9 overflow-hidden whitespace-nowrap ${
                            r === newRow - 1 && i === active ? 'outline outline-2 -outline-offset-2 outline-[#107c41]' : ''
                          }`}
                        >
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="flex justify-between bg-[#f3f2f1] px-3 py-1.5 text-xs text-[#555]">
                <span className="text-[#107c41] font-semibold border-b-2 border-[#107c41]">{c.head[0] === 'Cliente' ? 'Pedidos' : 'Orders'}</span>
                <span>{status}</span>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden bg-white text-[#202124] shadow-2xl text-sm">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-[#f6f8fc] border-b border-[#e0e0e0] font-semibold">
                <Mail className="w-4 h-4 text-[#ea4335]" /> {c.mail.inbox}
                {mailed && <span className="ml-auto bg-[#ea4335] text-white text-xs rounded-full px-2 py-0.5">1</span>}
              </div>
              <div className={`overflow-hidden transition-all duration-500 ${mailed ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="px-4 py-2.5 border-b border-[#eee] border-l-4 border-l-[#1a73e8] bg-[#e8f0fe]">
                  <div className="flex justify-between gap-2 font-bold">
                    <span>{c.mail.from}</span>
                    <span className="text-xs text-[#1a73e8]">{c.mail.now}</span>
                  </div>
                  <p className="font-semibold truncate">{c.mail.subject}</p>
                  <p className="text-[#5f6368] text-xs truncate">{c.mail.preview}</p>
                </div>
              </div>
              {c.mail.old.map(([from, subject]) => (
                <div key={from} className="flex gap-3 px-4 py-2 border-b border-[#eee] text-[#5f6368]">
                  <span className="w-24 shrink-0 truncate">{from}</span>
                  <span className="truncate">{subject}</span>
                </div>
              ))}
            </div>
            <a
              href={`https://wa.me/5511965189569?text=${encodeURIComponent(c.msg)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center px-6 py-3 bg-[#25d366] hover:bg-[#1ebe5a] text-[#0b141a] rounded-full font-semibold transition-colors"
            >
              {c.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AutomationDemo;
