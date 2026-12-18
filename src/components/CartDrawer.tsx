import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import type { CartItem, OrderRecord } from '../types';
import { formatRub } from '../data/shikData';
import { ShikImage } from './ShikImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onCompleteOrder: (record: OrderRecord) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onCompleteOrder,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Москва');
  const [delivery, setDelivery] = useState('СДЭК до ПВЗ');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const deliveryCost =
    items.length === 0 || delivery === 'Самовывоз со склада'
      ? 0
      : delivery.startsWith('СДЭК')
        ? 440
        : 390;
  const total = subtotal + deliveryCost;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) {
      setError('Введите корректный номер телефона (от 10 цифр).');
      return;
    }
    if (!name.trim()) {
      setError('Укажите ваше имя для получателя.');
      return;
    }
    setError('');
    const record: OrderRecord = {
      id: `SHK-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleDateString('ru-RU'),
      customerName: name.trim(),
      phone: phone.trim(),
      city: city.trim() || 'Москва',
      delivery,
      total,
      itemsSummary: items
        .map((i) => `${i.name} × ${i.quantity}`)
        .join(', '),
    };
    setConfirmedOrder(record);
    onCompleteOrder(record);
  };

  const resetAndClose = () => {
    setConfirmedOrder(null);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B0F17]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Корзина заказа ШИК"
    >
      <div
        className="flex-1"
        onClick={resetAndClose}
        aria-hidden="true"
      />
      <div className="w-full max-w-md bg-[#0E1420] border-l border-[#38BDF8]/20 h-full flex flex-col justify-between">
        <div className="px-6 py-5 border-b border-[#38BDF8]/15 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Корзина заказа</h2>
          <button
            onClick={resetAndClose}
            className="p-2 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/5 cursor-pointer"
            aria-label="Закрыть корзину"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {confirmedOrder ? (
            <div className="rounded-xl bg-[#10B981]/10 border border-[#10B981]/35 p-6 space-y-3">
              <CheckCircle2 className="w-8 h-8 text-[#10B981]" />
              <h3 className="text-lg font-bold text-white">
                Заказ {confirmedOrder.id} подтверждён
              </h3>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">
                {confirmedOrder.customerName}, мы подготовим отправку ({confirmedOrder.delivery}, г.{' '}
                {confirmedOrder.city}) и свяжемся по телефону{' '}
                <span className="font-mono text-white">{confirmedOrder.phone}</span>.
              </p>
              <div className="border-t border-[#10B981]/25 pt-3 text-xs space-y-1 font-mono tabular-nums text-[#CBD5E1]">
                <div>Состав: {confirmedOrder.itemsSummary}</div>
                <div className="text-white font-semibold pt-1">
                  К оплате: {formatRub(confirmedOrder.total)}
                </div>
              </div>
              <button
                onClick={resetAndClose}
                className="mt-3 w-full py-2.5 rounded-lg bg-[#00B4FF] text-[#0B0F17] text-xs font-semibold cursor-pointer"
              >
                Вернуться на сайт
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <p className="text-white font-medium">Корзина пока пуста</p>
              <p className="text-xs text-[#8E9BAE]">
                Добавьте комплект ШИК из каталога или рассчитайте размер в
                калькуляторе.
              </p>
            </div>
          ) : (
            <>
              <div className="divide-y divide-[#38BDF8]/12">
                {items.map((item) => (
                  <div key={item.productId} className="py-4 first:pt-0 flex gap-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#131B29] border border-[#38BDF8]/15 shrink-0">
                      <ShikImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        fallbackTitle={item.name}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-white truncate">
                          {item.name}
                        </h3>
                        <button
                          onClick={() => onRemove(item.productId)}
                          className="text-[#64748B] hover:text-[#FF5A36] cursor-pointer shrink-0"
                          aria-label={`Удалить ${item.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[11px] text-[#8E9BAE] truncate">
                        {item.meta}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-md border border-[#38BDF8]/20 bg-[#0B0F17]">
                          <button
                            onClick={() => onUpdateQty(item.productId, -1)}
                            className="p-1.5 text-[#CBD5E1] hover:text-white cursor-pointer"
                            aria-label="Уменьшить количество"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-mono text-white tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQty(item.productId, 1)}
                            className="p-1.5 text-[#CBD5E1] hover:text-white cursor-pointer"
                            aria-label="Увеличить количество"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="font-mono text-sm font-semibold text-white tabular-nums">
                          {formatRub(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <form
                id="checkout-form"
                onSubmit={handleCheckout}
                className="space-y-3 border-t border-[#38BDF8]/15 pt-5"
              >
                <p className="text-xs font-semibold text-white">
                  Оформление и доставка
                </p>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ваше имя *"
                  className="w-full rounded-lg bg-[#0B0F17] border border-[#38BDF8]/20 px-3.5 py-2.5 text-sm text-white placeholder-[#64748B] outline-none focus:border-[#00B4FF]"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Телефон +7 (999) 000-00-00 *"
                  className="w-full rounded-lg bg-[#0B0F17] border border-[#38BDF8]/20 px-3.5 py-2.5 text-sm font-mono text-white placeholder-[#64748B] outline-none focus:border-[#00B4FF]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Город"
                    className="w-full rounded-lg bg-[#0B0F17] border border-[#38BDF8]/20 px-3.5 py-2.5 text-xs text-white placeholder-[#64748B] outline-none focus:border-[#00B4FF]"
                  />
                  <select
                    value={delivery}
                    onChange={(e) => setDelivery(e.target.value)}
                    className="w-full rounded-lg bg-[#0B0F17] border border-[#38BDF8]/20 px-3 py-2.5 text-xs text-white outline-none focus:border-[#00B4FF] cursor-pointer"
                  >
                    <option>СДЭК до ПВЗ</option>
                    <option>Boxberry до ПВЗ</option>
                    <option>Самовывоз со склада</option>
                  </select>
                </div>
                {error && <p className="text-xs text-[#FF7D5F]">{error}</p>}
              </form>
            </>
          )}
        </div>

        {!confirmedOrder && items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#38BDF8]/15 bg-[#0B0F17] space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#94A3B8]">
                <span>Товары</span>
                <span className="font-mono tabular-nums">{formatRub(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#94A3B8]">
                <span>Доставка ({delivery})</span>
                <span className="font-mono tabular-nums">
                  {deliveryCost === 0 ? 'Бесплатно' : formatRub(deliveryCost)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-[#38BDF8]/12">
                <span>Итого</span>
                <span className="font-mono tabular-nums">{formatRub(total)}</span>
              </div>
            </div>
            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3.5 rounded-lg bg-[#00B4FF] hover:bg-[#38BDF8] text-[#0B0F17] text-sm font-semibold transition-colors cursor-pointer"
            >
              Подтвердить заказ
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
