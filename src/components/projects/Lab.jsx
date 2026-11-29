import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Cat, Gamepad2, Terminal, Activity, Lock, ExternalLink, Waves, Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const GH_USER = 'louketa';

const LAB = [
  {
    name: 'cat-office',
    icon: Cat,
    desc: { pt: 'Escritório voxel isométrico em Godot 4 onde cada agente do Claude Code vira um gato.', en: 'Isometric voxel office in Godot 4 where every Claude Code agent becomes a cat.' },
    tags: ['Godot 4', 'GDScript', 'Claude Code'],
    repo: null,
  },
  {
    name: 'hospital-containment',
    icon: Gamepad2,
    desc: { pt: 'HOSPITAL: Protocolo de Contenção, um roguelite de arena estilo Brotato em Godot 4.', en: 'HOSPITAL: Containment Protocol, a Brotato-style arena roguelite in Godot 4.' },
    tags: ['Godot 4', 'Roguelite'],
    repo: 'hospital-containment',
  },
  {
    name: 'Project-Selector',
    icon: Terminal,
    desc: { pt: 'TUI em Go para escolher o projeto em ./repo e abrir direto numa sessão do tmux.', en: 'Go TUI to pick a project in ./repo and open it straight into a tmux session.' },
    tags: ['Go', 'TUI', 'tmux'],
    repo: 'Project-Selector',
  },
  {
    name: 'gpu-status-tui',
    icon: Activity,
    desc: { pt: 'Monitor de GPU no terminal, escrito em Go.', en: 'GPU monitor for the terminal, written in Go.' },
    tags: ['Go', 'TUI', 'NVIDIA'],
    repo: 'gpu-status-tui',
  },
];

const CLIENTS = [
  { name: 'Simulador de Surf', icon: Waves, url: 'https://www.simuladordesurf.com.br', tags: ['React', 'Vite', 'Landing Page'], descKey: 'simuladorDesc', tone: 'text-yellow-300 border-yellow-300/30' },
  { name: 'Zero Um', icon: Globe, url: 'https://zeroeum.site', tags: ['Landing Page', 'UI/UX', 'Minimalist'], descKey: 'zeroeumDesc', tone: 'text-primary-200 border-primary-200/30' },
];

const Tag = ({ children }) => (
  <span className="px-2 py-0.5 rounded bg-primary-500/10 text-primary-300 text-[11px] font-mono border border-primary-500/20">{children}</span>
);

const timeAgo = (iso, lang) => {
  const diff = (new Date(iso).getTime() - Date.now()) / 1000;
  const rtf = new Intl.RelativeTimeFormat(lang === 'pt' ? 'pt-BR' : 'en', { numeric: 'auto' });
  const units = [['year', 31536000], ['month', 2592000], ['day', 86400], ['hour', 3600], ['minute', 60]];
  for (const [u, s] of units) if (Math.abs(diff) >= s) return rtf.format(Math.round(diff / s), u);
  return rtf.format(0, 'second');
};

// Repositórios públicos mais recentes, direto da API do GitHub (com cache de sessão para não estourar o limite)
const useLiveRepos = () => {
  const [state, setState] = useState({ status: 'loading', repos: [] });
  useEffect(() => {
    const ctrl = new AbortController();
    let cached = null;
    try { cached = JSON.parse(sessionStorage.getItem('lb-gh') || 'null'); } catch { /* sem storage */ }
    if (cached && Date.now() - cached.at < 10 * 60 * 1000) {
      setState({ status: 'ok', repos: cached.repos });
      return;
    }
    fetch(`https://api.github.com/users/${GH_USER}/repos?sort=pushed&per_page=12&type=owner`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((all) => {
        const repos = all
          .filter((r) => !r.fork && !r.archived)
          .slice(0, 6)
          .map((r) => ({ name: r.name, url: r.html_url, lang: r.language, pushed: r.pushed_at, desc: r.description, stars: r.stargazers_count }));
        try { sessionStorage.setItem('lb-gh', JSON.stringify({ at: Date.now(), repos })); } catch { /* ok */ }
        setState({ status: 'ok', repos });
      })
      .catch((e) => { if (e.name !== 'AbortError') setState({ status: 'error', repos: [] }); });
    return () => ctrl.abort();
  }, []);
  return state;
};

const LiveActivity = ({ t, lang }) => {
  const { status, repos } = useLiveRepos();
  return (
    <div className="spot rounded-2xl border border-primary-500/15 bg-dark-300/60 p-6">
      <div className="flex items-center gap-2 mb-4 font-mono text-xs uppercase tracking-widest text-primary-300/70">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-400" />
        </span>
        {t.liveTitle}
      </div>
      {status === 'loading' && (
        <div className="space-y-2">{[0, 1, 2].map((i) => <div key={i} className="h-8 rounded bg-dark-200 animate-pulse" />)}</div>
      )}
      {status === 'error' && <p className="text-sm text-primary-300/60">{t.liveOffline}</p>}
      {status === 'ok' && (
        <ul className="divide-y divide-primary-500/10">
          {repos.map((r) => (
            <li key={r.name}>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-2.5 group">
                <span className="font-mono text-sm text-primary-100 group-hover:text-accent-300 transition-colors truncate">{r.name}</span>
                {r.lang && <span className="hidden sm:inline text-[11px] font-mono text-primary-300/60">{r.lang}</span>}
                <span className="ml-auto text-xs text-primary-300/50 shrink-0">{t.pushed} {timeAgo(r.pushed, lang)}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const Lab = () => {
  const { translations, language } = useLanguage();
  const t = translations.projects;
  return (
    <div>
      <h3 className="text-2xl font-bold text-white mb-2 font-mono">{t.labTitle}</h3>
      <p className="text-primary-100/60 mb-8 max-w-2xl">{t.labIntro}</p>

      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        {LAB.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className="spot rounded-2xl border border-primary-500/15 bg-dark-300/60 p-6 flex flex-col hover:border-primary-400/40 transition-colors"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-lg bg-primary-500/10"><p.icon className="w-5 h-5 text-primary-400" /></div>
              <h4 className="font-mono font-bold text-white">{p.name}</h4>
            </div>
            <p className="text-sm text-primary-100/70 mb-4 flex-1">{p.desc[language]}</p>
            <div className="flex flex-wrap gap-1.5 mb-4">{p.tags.map((x) => <Tag key={x}>{x}</Tag>)}</div>
            {p.repo ? (
              <a href={`https://github.com/${GH_USER}/${p.repo}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-accent-400 hover:text-accent-300">
                {t.repo} <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs text-primary-300/50 font-mono"><Lock className="w-3.5 h-3.5" /> {t.private}</span>
            )}
          </motion.div>
        ))}
      </div>

      <LiveActivity t={t} lang={language} />

      <h3 className="text-2xl font-bold text-white mt-16 mb-6 font-mono">{t.clientsTitle}</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        {CLIENTS.map((c) => (
          <a
            key={c.name}
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`spot group rounded-2xl border bg-dark-300/60 p-6 transition-all hover:-translate-y-1 ${c.tone}`}
          >
            <div className="flex items-center gap-3 mb-3">
              <c.icon className="w-5 h-5" />
              <h4 className="font-bold text-lg text-white group-hover:underline">{c.name}</h4>
              <ExternalLink className="w-4 h-4 ml-auto opacity-60" />
            </div>
            <p className="text-sm text-primary-100/70 mb-4">{t[c.descKey]}</p>
            <div className="flex flex-wrap gap-1.5">{c.tags.map((x) => <Tag key={x}>{x}</Tag>)}</div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Lab;
