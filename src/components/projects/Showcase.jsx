import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

// Moldura padrão dos três projetos em destaque: texto de um lado, "visual" do outro.
const Showcase = ({ id, index, tag, title, tagline, desc, points, links, stack, visual, visualBelow = false, reverse = false }) => (
  <motion.article
    id={id}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.6 }}
    className="spot rounded-3xl border border-primary-500/15 bg-dark-300/60 backdrop-blur-sm p-6 md:p-10 overflow-hidden"
  >
    <div className={visualBelow ? 'grid lg:grid-cols-2 gap-8 lg:gap-12' : `grid lg:grid-cols-12 gap-8 lg:gap-12 items-center ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
      <div className={visualBelow ? '' : 'lg:col-span-5'}>
        <div className="flex items-center gap-3 mb-4 font-mono text-xs uppercase tracking-widest text-accent-400">
          <span className="text-primary-500/60">0{index}</span>
          <span className="h-px w-8 bg-primary-500/40" />
          {tag}
        </div>
        <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-3 font-mono">{title}</h3>
        <p className="text-lg text-primary-200 font-medium mb-4">{tagline}</p>
        <p className="text-primary-100/70 leading-relaxed">{desc}</p>

        {stack && (
          <div className="flex flex-wrap gap-2 mt-5">
            {stack.map((s) => (
              <span key={s} className="px-2.5 py-1 rounded-md bg-primary-500/10 text-primary-300 text-xs font-mono border border-primary-500/20">
                {s}
              </span>
            ))}
          </div>
        )}

        {links && <div className="flex flex-wrap gap-3 mt-6">{links}</div>}
      </div>

      {visualBelow ? (
        <ul className="space-y-3 self-center">
          {points.map((p) => (
            <li key={p} className="flex gap-3 text-primary-100/80">
              <Check className="w-5 h-5 mt-0.5 shrink-0 text-primary-400" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="lg:col-span-7 min-w-0">{visual}</div>
      )}
    </div>

    {!visualBelow && (
      <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 mt-8 pt-8 border-t border-primary-500/10">
        {points.map((p) => (
          <li key={p} className="flex gap-3 text-primary-100/80 text-sm">
            <Check className="w-4 h-4 mt-0.5 shrink-0 text-primary-400" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    )}

    {visualBelow && <div className="mt-10">{visual}</div>}
  </motion.article>
);

export const LinkButton = ({ href, children, primary = false, icon: Icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
      primary
        ? 'bg-primary-500 text-dark-600 hover:bg-primary-400 shadow-lg shadow-primary-500/20'
        : 'border border-primary-500/30 text-primary-200 hover:border-primary-400 hover:text-white'
    }`}
  >
    {Icon && <Icon className="w-4 h-4" />}
    {children}
  </a>
);

export default Showcase;
