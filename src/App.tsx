import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import {
  CONTACT_INFO,
  MARKETPLACES,
  MESSENGERS,
} from './data/shikData';
import type {
  CallbackContext,
  CartItem,
  OrderRecord,
  PageId,
  ProductItem,
} from './types';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { TechnologyPage } from './pages/TechnologyPage';
import { B2BPage } from './pages/B2BPage';
import { ContactsPage } from './pages/ContactsPage';
import { CartDrawer } from './components/CartDrawer';
import { CallbackModal } from './components/CallbackModal';

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Главная' },
  { id: 'catalog', label: 'Каталог' },
  { id: 'calculator', label: 'Калькулятор' },
  { id: 'technology', label: 'Технология' },
  { id: 'b2b', label: 'Опт B2B' },
  { id: 'contacts', label: 'Контакты' },
];

const CART_STORAGE_KEY = 'shik_cart_v1';
const ORDERS_STORAGE_KEY = 'shik_orders_v1';

function readInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return NAV_ITEMS.some((i) => i.id === hash) ? hash : 'home';
}

export default function App() {
  const [page, setPage] = useState<PageId>(readInitialPage);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [callbackCtx, setCallbackCtx] = useState<CallbackContext | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    const onHash = () => setPage(readInitialPage());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (next: PageId) => {
    setPage(next);
    setMobileMenuOpen(false);
    window.location.hash = next === 'home' ? '' : next;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const handleAddToCart = (product: ProductItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          meta: `${product.tireWidthRange} · ${product.priceUnit}`,
          unitPrice: product.price,
          quantity: 1,
          image: product.image,
        },
      ];
    });
    showToast(`Добавлено: ${product.name}`);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.productId === productId
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemove = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  };

  const handleCompleteOrder = (record: OrderRecord) => {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      const list: OrderRecord[] = raw ? JSON.parse(raw) : [];
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([record, ...list]));
    } catch {
      // ignore storage errors
    }
    setCart([]);
  };

  const openCallback = (presetNote?: string) => {
    setCallbackCtx({
      title: 'Заказать звонок',
      subtitle: 'Инженер ШИК поможет подобрать ширину ленты и рассчитает доставку.',
      presetNote,
      mode: 'callback',
    });
  };

  const openCalculatedOrder = (note: string, amount: number) => {
    setCallbackCtx({
      title: 'Оформление расчётного комплекта',
      subtitle: 'Выбранные параметры шин уже прикреплены к заявке.',
      presetNote: note,
      mode: 'order',
      orderAmount: amount,
    });
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F17] text-[#F8FAFC]">
      {/* Clean 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 h-16 bg-[#0B0F17]/90 backdrop-blur-md border-b border-[#38BDF8]/14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark + compact tire-wave mark */}
          <button
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <svg
              viewBox="0 0 28 28"
              className="w-7 h-7 shrink-0"
              aria-hidden="true"
            >
              <circle
                cx="14"
                cy="14"
                r="11.5"
                fill="#131B29"
                stroke="#00B4FF"
                strokeWidth="2.2"
              />
              <circle
                cx="14"
                cy="14"
                r="7.5"
                fill="none"
                stroke="#38BDF8"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              <path
                d="M 6.5 14 Q 9.5 8.5, 11.5 14 T 16.5 14 T 21.5 14"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </svg>
            ШИК
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#94A3B8]"
            aria-label="Основная навигация"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  page === item.id
                    ? 'text-white'
                    : 'hover:text-white'
                }`}
              >
                {item.label}
                {page === item.id && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#00B4FF]" />
                )}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA (+ compact cart & mobile menu trigger) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2.5 rounded-lg text-[#CBD5E1] hover:text-white hover:bg-[#131B29] transition-colors cursor-pointer"
              aria-label={`Корзина (${cartCount})`}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#00B4FF] text-[#0B0F17] font-mono text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => openCallback()}
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-[#00B4FF] hover:bg-[#38BDF8] text-[#0B0F17] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Заказать звонок
            </button>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-[#CBD5E1] hover:text-white hover:bg-[#131B29] cursor-pointer"
              aria-label="Меню"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0E1420] border-b border-[#38BDF8]/20 px-4 py-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  page === item.id
                    ? 'bg-[#00B4FF]/15 text-[#38BDF8]'
                    : 'text-[#CBD5E1] hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openCallback();
              }}
              className="w-full mt-2 py-3 rounded-lg bg-[#00B4FF] text-[#0B0F17] text-sm font-semibold"
            >
              Заказать звонок
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {page === 'home' && (
          <HomePage
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
            onOpenCallback={openCallback}
          />
        )}
        {page === 'catalog' && (
          <CatalogPage
            onAddToCart={handleAddToCart}
            onOpenCallback={openCallback}
          />
        )}
        {page === 'calculator' && (
          <CalculatorPage onOrderCalculated={openCalculatedOrder} />
        )}
        {page === 'technology' && <TechnologyPage />}
        {page === 'b2b' && <B2BPage onAddToCart={handleAddToCart} />}
        {page === 'contacts' && <ContactsPage />}
      </main>

      {/* Quiet Structured Footer */}
      <footer className="border-t border-[#38BDF8]/14 bg-[#080B11] text-xs text-[#8E9BAE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-3">
            <div className="text-base font-extrabold text-white tracking-tight">
              ШИК — Шумоизоляционный Комплект
            </div>
            <p className="leading-relaxed">
              Производитель систем акустического демпфирования легковых шин.
              Точные размеры 145 / 170 / 195 / 225 мм, спецсерия EV и оптовые
              рулоны B2B.
            </p>
            <div className="font-mono text-[11px] tabular-nums pt-1 text-[#64748B]">
              {CONTACT_INFO.company} · ИНН {CONTACT_INFO.inn}
            </div>
          </div>

          <div>
            <div className="font-semibold text-white mb-3">Разделы</div>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => navigate(item.id)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-semibold text-white mb-3">Маркетплейсы</div>
            <ul className="space-y-2">
              {MARKETPLACES.map((mp) => (
                <li key={mp.id}>
                  <a
                    href={mp.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {mp.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-semibold text-white">Связь</div>
            <a
              href={CONTACT_INFO.phoneHref}
              className="block font-mono text-sm font-semibold text-white hover:text-[#38BDF8] tabular-nums"
            >
              {CONTACT_INFO.phoneDisplay}
            </a>
            <div>{CONTACT_INFO.hours}</div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1">
              {MESSENGERS.map((m) => (
                <a
                  key={m.id}
                  href={m.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors font-medium"
                  style={{ color: m.color }}
                >
                  {m.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#38BDF8]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#64748B]">
            <span>© {new Date().getFullYear()} ШИК Акустика. Все права защищены.</span>
            <span>ОГРН {CONTACT_INFO.ogrn} · Доставка по РФ</span>
          </div>
        </div>
      </footer>

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onCompleteOrder={handleCompleteOrder}
      />

      {/* Callback / Calculated Order Modal */}
      <CallbackModal
        context={callbackCtx}
        onClose={() => setCallbackCtx(null)}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          className="fixed bottom-6 right-6 z-50 rounded-xl bg-[#131B29] border border-[#00B4FF]/45 px-5 py-3 text-sm text-white flex items-center gap-4 shadow-xl"
          role="status"
        >
          <span>{toast}</span>
          <button
            onClick={() => {
              setToast(null);
              setCartOpen(true);
            }}
            className="text-xs font-semibold text-[#38BDF8] hover:text-white cursor-pointer whitespace-nowrap"
          >
            Открыть →
          </button>
        </div>
      )}
    </div>
  );
}
