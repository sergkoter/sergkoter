import React, { useEffect, useState } from 'react';
import { CheckCircle2, Phone, X } from 'lucide-react';
import type { CallbackContext } from '../types';
import { CONTACT_INFO, MESSENGERS, formatRub } from '../data/shikData';

interface CallbackModalProps {
  context: CallbackContext | null;
  onClose: () => void;
}

export const CallbackModal: React.FC<CallbackModalProps> = ({
  context,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (context) {
      setNote(context.presetNote ?? '');
      setSubmitted(false);
      setError('');
    }
  }, [context]);

  if (!context) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) {
      setError('Пожалуйста, введите корректный номер телефона (от 10 цифр).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0F17]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={context.title}
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#131B29] border border-[#38BDF8]/25 p-6 sm:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/5 cursor-pointer"
          aria-label="Закрыть окно"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-4 space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#10B981]" />
            <h2 className="text-xl font-bold text-white">Заявка отправлена</h2>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Мы перезвоним на номер{' '}
              <span className="font-mono text-white">{phone}</span> в течение 15
              минут в рабочее время ({CONTACT_INFO.hours}).
            </p>
            {note && (
              <p className="text-xs text-[#8E9BAE] bg-[#0B0F17] rounded-lg p-3 border border-[#38BDF8]/15">
                {note}
              </p>
            )}
            <button
              onClick={onClose}
              className="mt-2 px-6 py-2.5 rounded-lg bg-[#00B4FF] text-[#0B0F17] text-sm font-semibold cursor-pointer"
            >
              Готово
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-bold text-white pr-8">{context.title}</h2>
            <p className="text-xs text-[#94A3B8] mt-1.5 mb-5">{context.subtitle}</p>

            {context.orderAmount ? (
              <div className="mb-4 px-4 py-3 rounded-lg bg-[#0B0F17] border border-[#38BDF8]/20 flex items-center justify-between text-sm">
                <span className="text-[#CBD5E1]">Сумма расчёта</span>
                <span className="font-mono font-bold text-[#38BDF8] tabular-nums">
                  {formatRub(context.orderAmount)}
                </span>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-[#94A3B8] mb-1.5">
                  Ваше имя
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Игорь"
                  className="w-full rounded-lg bg-[#0B0F17] border border-[#38BDF8]/20 px-4 py-3 text-sm text-white placeholder-[#64748B] outline-none focus:border-[#00B4FF]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#94A3B8] mb-1.5">
                  Телефон *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+7 (999) 000-00-00"
                  className="w-full rounded-lg bg-[#0B0F17] border border-[#38BDF8]/20 px-4 py-3 text-sm font-mono text-white placeholder-[#64748B] outline-none focus:border-[#00B4FF]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#94A3B8] mb-1.5">
                  Комментарий / размер шин
                </label>
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Например: 225/50 R17, нужна доставка СДЭК в Казань"
                  className="w-full rounded-lg bg-[#0B0F17] border border-[#38BDF8]/20 px-4 py-2.5 text-xs text-white placeholder-[#64748B] outline-none focus:border-[#00B4FF] resize-none"
                />
              </div>
              {error && <p className="text-xs text-[#FF7D5F]">{error}</p>}
              <button
                type="submit"
                className="w-full py-3.5 rounded-lg bg-[#00B4FF] hover:bg-[#38BDF8] text-[#0B0F17] text-sm font-semibold transition-colors cursor-pointer"
              >
                {context.mode === 'order' ? 'Оформить заявку' : 'Жду звонка'}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-[#38BDF8]/15 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#8E9BAE]">Или свяжитесь напрямую</span>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 font-mono text-white hover:text-[#38BDF8]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {MESSENGERS.map((m) => (
                  <a
                    key={m.id}
                    href={m.href}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2 rounded-lg bg-[#0B0F17] border border-[#38BDF8]/15 hover:border-[#38BDF8]/45 text-center text-[11px] font-semibold transition-colors"
                    style={{ color: m.color }}
                  >
                    {m.name}
                  </a>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
