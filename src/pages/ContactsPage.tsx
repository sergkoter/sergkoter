import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  CONTACT_INFO,
  MARKETPLACES,
  MESSENGERS,
} from '../data/shikData';

export const ContactsPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Подбор комплекта B2C');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) return;
    setSent(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24 space-y-14">
      <div>
        <p className="text-xs font-medium text-[#38BDF8] mb-2">
          Склад, офис и быстрая связь
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Контакты и доставка по РФ
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="shik-card rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#8E9BAE] mb-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
                  Единая линия по РФ (бесплатно)
                </div>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="font-mono text-xl font-bold text-white hover:text-[#38BDF8] transition-colors tabular-nums"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
                <p className="text-xs text-[#8E9BAE] mt-1">{CONTACT_INFO.hours}</p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs text-[#8E9BAE] mb-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#38BDF8]" />
                  Электронная почта
                </div>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="block text-sm font-semibold text-white hover:text-[#38BDF8]"
                >
                  {CONTACT_INFO.email}
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.b2bEmail}`}
                  className="block text-xs text-[#FACC15] hover:underline mt-1"
                >
                  Опт B2B: {CONTACT_INFO.b2bEmail}
                </a>
              </div>
            </div>

            <div className="border-t border-[#38BDF8]/12 pt-5">
              <div className="flex items-center gap-2 text-xs text-[#8E9BAE] mb-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
                Производство и центральный склад отгрузки
              </div>
              <p className="text-sm text-white font-medium">
                {CONTACT_INFO.address}
              </p>
              <p className="text-xs text-[#94A3B8] mt-1.5">
                Отгрузка розничных заказов: СДЭК, Boxberry. Оптовые палеты B2B:
                ПЭК, Деловые Линии, самовывоз.
              </p>
            </div>
          </div>

          {/* Messengers */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">
              Быстрая связь в мессенджерах
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {MESSENGERS.map((m) => (
                <a
                  key={m.id}
                  href={m.href}
                  target="_blank"
                  rel="noreferrer"
                  className="shik-card shik-card-hover rounded-xl p-4 flex flex-col justify-between"
                >
                  <span
                    className="text-sm font-bold"
                    style={{ color: m.color }}
                  >
                    {m.name}
                  </span>
                  <span className="text-[11px] text-[#94A3B8] mt-2 truncate">
                    {m.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Marketplaces */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">
              Официальные магазины на маркетплейсах
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MARKETPLACES.map((mp) => (
                <a
                  key={mp.id}
                  href={mp.url}
                  target="_blank"
                  rel="noreferrer"
                  className="shik-card shik-card-hover rounded-xl px-5 py-4 flex items-center justify-between"
                >
                  <div>
                    <div
                      className="text-sm font-bold"
                      style={{ color: mp.accent }}
                    >
                      {mp.name}
                    </div>
                    <div className="text-xs text-[#8E9BAE] mt-0.5">
                      {mp.tagline}
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#8E9BAE] shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Requisites + Message Form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="shik-card rounded-2xl p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-white mb-4">
              Написать инженеру ШИК
            </h2>
            {sent ? (
              <div className="rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 p-5 space-y-2">
                <CheckCircle2 className="w-6 h-6 text-[#10B981]" />
                <p className="text-sm font-semibold text-white">
                  Сообщение отправлено
                </p>
                <p className="text-xs text-[#CBD5E1]">
                  Перезвоним на {phone} по теме «{topic}» в ближайшее рабочее
                  время.
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setPhone('');
                  }}
                  className="text-xs text-[#38BDF8] pt-1 cursor-pointer"
                >
                  Новое обращение
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-[#94A3B8] mb-1.5">
                    Тема обращения
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-lg bg-[#0B0F17] border border-[#38BDF8]/20 px-4 py-3 text-sm text-white outline-none focus:border-[#00B4FF] cursor-pointer"
                  >
                    <option>Подбор комплекта B2C</option>
                    <option>Серия ШИК-EV (электромобиль)</option>
                    <option>Оптовые поставки B2B (рулоны)</option>
                    <option>Партнёрство для шинного центра</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#94A3B8] mb-1.5">
                    Ваше имя
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Александр"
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
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-lg bg-[#00B4FF] hover:bg-[#38BDF8] text-[#0B0F17] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Заказать обратный звонок
                </button>
              </form>
            )}
          </div>

          <div className="shik-card rounded-2xl p-6 text-xs text-[#94A3B8] space-y-1.5 font-mono tabular-nums">
            <div className="font-sans text-sm font-semibold text-white mb-2">
              Реквизиты компании
            </div>
            <div>{CONTACT_INFO.company}</div>
            <div>ИНН: {CONTACT_INFO.inn}</div>
            <div>ОГРН: {CONTACT_INFO.ogrn}</div>
            <div className="font-sans pt-1 text-[#8E9BAE]">
              Оплата по счёту с НДС, картой онлайн или при получении в ПВЗ.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
