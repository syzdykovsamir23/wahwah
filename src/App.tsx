import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MapPin, Phone, Clock, Star, Instagram, Mail, 
  ChevronDown, X, Menu as MenuIcon, 
  Flame, Award, Users, Music, Baby,
  MessageCircle, Navigation
} from 'lucide-react'

interface MenuItem {
  name: string
  price: number
  description?: string
  popular?: boolean
  spicy?: boolean
  image?: string
}

interface MenuCategory {
  id: string
  name: string
  icon: string
  items: MenuItem[]
}

const menuData: MenuCategory[] = [
  {
    id: 'khinkali',
    name: 'Хинкали',
    icon: '🥟',
    items: [
      { name: 'Хинкали с мясом телятины (1 шт)', price: 890, description: 'Классические грузинские, 40г', popular: true },
      { name: 'Хинкали с мясом (5 шт)', price: 4480, description: 'Сочные, с бульоном внутри' },
      { name: 'Хинкали с бараниной (5 шт)', price: 4780, description: 'С ароматными специями' },
      { name: 'Хинкали с сыром (5 шт)', price: 3980, description: 'С сулугуни и зеленью' },
      { name: 'Хинкали с грибами (5 шт)', price: 3980, description: 'Вегетарианские' },
      { name: 'Хинкали жареные (5 шт)', price: 4680, description: 'Хрустящая корочка' },
    ]
  },
  {
    id: 'khachapuri',
    name: 'Хачапури',
    icon: '🧀',
    items: [
      { name: 'Хачапури по-аджарски', price: 4770, description: 'Лодочка с яйцом и маслом', popular: true, image: '/images/hero.jpg' },
      { name: 'Хачапури по-мегрельски', price: 4970, description: 'Двойной сыр внутри и снаружи' },
      { name: 'Хачапури по-имеретински', price: 3790, description: 'Классический круглый' },
      { name: 'Хачапури на шампуре', price: 3890, description: 'Сыр сулугуни на углях' },
      { name: 'Пеновани', price: 2890, description: 'Слоёный хачапури' },
      { name: 'Ачма', price: 3490, description: 'Грузинская лазанья с сыром' },
    ]
  },
  {
    id: 'hot',
    name: 'Горячие блюда',
    icon: '🔥',
    items: [
      { name: 'Чкмерули из фермерского цыпленка', price: 4800, description: 'В сливочно-чесночном соусе', popular: true, image: '/images/chkmeruli.jpg' },
      { name: 'Цыпленок табака', price: 4590, description: 'С аджикой и сацебели' },
      { name: 'Чашушули из телятины', price: 4990, description: 'Острое рагу по-грузински', spicy: true },
      { name: 'Оджахури со свининой', price: 4690, description: 'С картофелем и специями' },
      { name: 'Чакапули из ягненка', price: 5490, description: 'С тархуном и ткемали', spicy: true },
      { name: 'Кучмачи', price: 3890, description: 'Из потрошков с гранатом' },
    ]
  },
  {
    id: 'shashlik',
    name: 'Шашлык и Мцвади',
    icon: '🍖',
    items: [
      { name: 'Мцвади из каре ягненка', price: 4790, description: '200г', popular: true, image: '/images/shashlik.jpg' },
      { name: 'Люля-кебаб из баранины', price: 3790, description: '200г, на мангале' },
      { name: 'Люля-кебаб из телятины', price: 3690, description: '200г' },
      { name: 'Шашлык из свиной шеи', price: 4290, description: '250г' },
      { name: 'Шашлык из куриного бедра', price: 3490, description: '200г' },
      { name: 'Стейк Рибай', price: 12000, description: '800г, мраморная говядина' },
      { name: 'Форель на сковороде', price: 5380, description: 'С соусом тбилисури' },
    ]
  },
  {
    id: 'soups',
    name: 'Супы',
    icon: '🍲',
    items: [
      { name: 'Харчо из говядины', price: 2590, description: 'Острый, с орехами', spicy: true },
      { name: 'Чихиртма', price: 2390, description: 'Куриный суп с яйцом' },
      { name: 'Суп из чечевицы', price: 1990, description: 'Вегетарианский' },
      { name: 'Хашлама', price: 3290, description: 'Баранина с овощами' },
    ]
  },
  {
    id: 'cold',
    name: 'Холодные закуски',
    icon: '🥗',
    items: [
      { name: 'Пхали ассорти (5 видов)', price: 3290, description: 'Шпинат, свекла, фасоль, баклажан, капуста' },
      { name: 'Бадриджани', price: 2890, description: 'Рулетики из баклажан с орехами' },
      { name: 'Сациви из курицы', price: 3190, description: 'В ореховом соусе' },
      { name: 'Грузинский сыр ассорти', price: 3890, description: 'Сулугуни, имеретинский, копченый' },
      { name: 'Салат по-грузински', price: 2290, description: 'Помидоры, огурцы, орехи' },
      { name: 'Тартар из говядины', price: 3990, description: 'По-грузински с ткемали' },
    ]
  },
  {
    id: 'bread',
    name: 'Хлеб и Гарниры',
    icon: '🍞',
    items: [
      { name: 'Шоти пури', price: 790, description: 'Грузинский лаваш из тандыра', popular: true },
      { name: 'Мчади', price: 890, description: 'Кукурузные лепешки' },
      { name: 'Картофель по-грузински', price: 1790, description: 'С аджикой' },
      { name: 'Овощи на мангале', price: 2490, description: 'Баклажан, перец, помидор' },
      { name: 'Лобио в горшочке', price: 2190, description: 'Красная фасоль' },
    ]
  },
  {
    id: 'desserts',
    name: 'Десерты',
    icon: '🍰',
    items: [
      { name: 'Облачный хинкал', price: 2590, description: 'Фирменный десерт', popular: true },
      { name: 'Наполеон по-грузински', price: 2190, description: 'С заварным кремом' },
      { name: 'Пеламуши', price: 1890, description: 'Виноградный десерт' },
      { name: 'Чурчхела ассорти', price: 1590, description: '3 штуки' },
      { name: 'Мороженое домашнее', price: 1490, description: '3 шарика' },
    ]
  },
  {
    id: 'drinks',
    name: 'Напитки',
    icon: '🍷',
    items: [
      { name: 'Домашнее вино Саперави (1л)', price: 5990, description: 'Красное сухое' },
      { name: 'Домашнее вино Ркацители (1л)', price: 5990, description: 'Белое сухое' },
      { name: 'Лимонад Тархун', price: 1290, description: '0.5л, домашний' },
      { name: 'Лимонад Дюшес', price: 1290, description: '0.5л' },
      { name: 'Лимонад Саперави', price: 1290, description: '0.5л' },
      { name: 'Чай по-грузински', price: 1490, description: 'С чабрецом и мятой' },
      { name: 'Кофе по-турецки', price: 1190, description: 'На песке' },
      { name: 'Боржоми', price: 990, description: '0.5л' },
    ]
  },
]

const reviews = [
  { name: 'Айгерим К.', rating: 5, text: 'Лучшие хинкали в Астане! Атмосфера как в Тбилиси, шеф-повар грузин — чувствуется аутентичность. Хачапури по-аджарски — просто космос!', date: '2 недели назад', avatar: 'АК' },
  { name: 'Данияр С.', rating: 5, text: 'Ходим всей семьей. Детская комната спасает, дети заняты, а мы наслаждаемся чкмерули и вином. Персонал очень внимательный.', date: '1 месяц назад', avatar: 'ДС' },
  { name: 'Мария И.', rating: 5, text: 'Отмечали день рождения в VIP-зале. Живая музыка, танцы, еда на высшем уровне. Мцвади из ягненка — тает во рту!', date: '3 недели назад', avatar: 'МИ' },
  { name: 'Тимур А.', rating: 5, text: '4.9 не просто так! Порции большие, цены адекватные для такого качества. Харчо острое как надо. Вернемся обязательно.', date: '5 дней назад', avatar: 'ТА' },
]

export default function App() {
  const [activeCategory, setActiveCategory] = useState('khinkali')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-[#0f0a07] text-[#f5ede3] overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap');
        * { font-family: 'Manrope', system-ui, -apple-system, sans-serif; }
        h1, h2, h3, .display { font-family: 'Playfair Display', Georgia, serif; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: #1a120e; }
        ::-webkit-scrollbar-thumb { background: #8b5e34; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #a66f3d; }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#0f0a07]/95 backdrop-blur-xl border-b border-[#2a1f18]' : 'bg-transparent'}`}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-[80px]">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#c97a3d] to-[#8b3a2e] flex items-center justify-center shadow-lg shadow-[#c97a3d]/20">
                <span className="text-2xl">🥟</span>
              </div>
              <div>
                <div className="text-[22px] font-bold tracking-tight leading-none display">Wah-Wah</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#c97a3d] font-semibold">Грузинский ресторан</div>
              </div>
            </motion.div>

            <div className="hidden lg:flex items-center gap-8">
              {['Меню', 'О нас', 'Галерея', 'Отзывы', 'Контакты'].map((item, i) => (
                <button key={item} onClick={() => scrollTo(['menu', 'about', 'gallery', 'reviews', 'contacts'][i])} 
                  className="text-[14px] font-medium text-[#d4c4b0] hover:text-white transition-colors relative group">
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#c97a3d] group-hover:w-full transition-all duration-300" />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <a href="https://wa.me/77775004466" target="_blank" className="hidden md:flex items-center gap-2 px-5 h-11 rounded-full bg-[#25D366] text-black font-semibold text-[14px] hover:bg-[#20bd5a] transition-colors">
                <MessageCircle size={18} />
                <span>WhatsApp</span>
              </a>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden w-11 h-11 grid place-items-center rounded-xl bg-[#1a120e] border border-[#2a1f18]">
                {mobileMenuOpen ? <X size={20} /> : <MenuIcon size={20} />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="lg:hidden border-t border-[#2a1f18] bg-[#0f0a07]/98 backdrop-blur-xl">
              <div className="px-6 py-4 space-y-1">
                {['Меню', 'О нас', 'Галерея', 'Отзывы', 'Контакты'].map((item, i) => (
                  <button key={item} onClick={() => scrollTo(['menu', 'about', 'gallery', 'reviews', 'contacts'][i])} className="w-full text-left py-3 text-[15px] font-medium text-[#d4c4b0]">
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero */}
      <section className="relative min-h-[100vh] flex items-center pt-[80px]">
        <div className="absolute inset-0">
          <img src="/images/hero.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f0a07]/70 via-[#0f0a07]/85 to-[#0f0a07]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_#0f0a07_80%)]"></div>
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                <div className="inline-flex items-center gap-2 px-4 h-8 rounded-full bg-[#c97a3d]/15 border border-[#c97a3d]/30 mb-6">
                  <div className="w-2 h-2 rounded-full bg-[#c97a3d] animate-pulse" />
                  <span className="text-[12px] font-semibold tracking-wider uppercase text-[#e8a96a]">Открыто сейчас • до 00:00</span>
                </div>
                
                <h1 className="display text-[clamp(48px,8vw,92px)] font-bold leading-[0.85] tracking-[-0.02em] mb-6">
                  Грузия
                  <br />
                  <span className="text-[#c97a3d]">в сердце</span>
                  <br />
                  Астаны
                </h1>
                
                <p className="text-[18px] lg:text-[20px] leading-relaxed text-[#d4c4b0] max-w-[560px] mb-10">
                  Кухней управляет знаменитый грузинский шеф-повар. 4.9 ★ из 2109 оценок. 
                  Хинкали, хачапури, чкмерули — всё как в Тбилиси.
                </p>

                <div className="flex flex-wrap gap-3 mb-12">
                  <button onClick={() => scrollTo('menu')} className="group relative px-8 h-[52px] rounded-full bg-white text-black font-semibold overflow-hidden">
                    <span className="relative z-10 flex items-center gap-2">
                      Смотреть меню
                      <ChevronDown size={18} className="group-hover:translate-y-0.5 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-[#c97a3d] to-[#e8a96a] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                  <a href="tel:+77775004466" className="px-8 h-[52px] grid place-items-center rounded-full border border-[#3a2a20] font-semibold hover:bg-white/5 transition-colors">
                    Забронировать
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-8 text-[14px]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#1a120e] border border-[#2a1f18] grid place-items-center">
                      <Star size={18} className="text-[#c97a3d] fill-[#c97a3d]" />
                    </div>
                    <div>
                      <div className="font-bold text-white">4.9 из 5</div>
                      <div className="text-[#9a8673] text-[13px]">2109 оценок в 2ГИС</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#1a120e] border border-[#2a1f18] grid place-items-center">
                      <Users size={18} className="text-[#c97a3d]" />
                    </div>
                    <div>
                      <div className="font-bold text-white">8000 ₸</div>
                      <div className="text-[#9a8673] text-[13px]">средний чек</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-5">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
                <div className="relative rounded-[32px] overflow-hidden bg-[#1a120e]/80 backdrop-blur-2xl border border-[#2a1f18] p-[1px]">
                  <div className="rounded-[31px] bg-[#0f0a07]/90 p-8">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-[20px] font-bold">Сегодня в Wah-Wah</h3>
                      <div className="flex gap-1.5">
                        {[...Array(3)].map((_, i) => <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#c97a3d]/60" />)}
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      {[
                        { icon: Clock, label: 'Работаем', value: '12:00 — 00:00' },
                        { icon: MapPin, label: 'Адрес', value: 'пр. Женис, 5' },
                        { icon: Music, label: 'Сегодня', value: 'Живая музыка 20:00' },
                        { icon: Baby, label: 'Для детей', value: 'Игровая комната' },
                      ].map((item) => (
                        <div key={item.label} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/[0.02] transition-colors">
                          <div className="w-10 h-10 rounded-xl bg-[#c97a3d]/10 grid place-items-center shrink-0">
                            <item.icon size={18} className="text-[#e8a96a]" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-[12px] text-[#9a8673]">{item.label}</div>
                            <div className="font-medium truncate">{item.value}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-6 border-t border-[#2a1f18] grid grid-cols-2 gap-3">
                      <a href="https://2gis.kz/astana/firm/70000001082663349" target="_blank" className="h-11 grid place-items-center rounded-xl bg-[#1a120e] border border-[#2a1f18] text-[13px] font-medium hover:border-[#c97a3d]/50 transition-colors">
                        2ГИС
                      </a>
                      <a href="https://instagram.com/wahwah.astana" target="_blank" className="h-11 grid place-items-center rounded-xl bg-[#1a120e] border border-[#2a1f18] text-[13px] font-medium hover:border-[#c97a3d]/50 transition-colors">
                        Instagram
                      </a>
                    </div>
                  </div>
                </div>

                {/* Floating cards */}
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -right-6 -top-6 hidden xl:block">
                  <div className="px-4 py-3 rounded-2xl bg-[#c97a3d] text-black shadow-xl shadow-[#c97a3d]/20">
                    <div className="text-[11px] font-bold uppercase tracking-wider">Хит</div>
                    <div className="font-bold">Хачапури</div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="relative py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="max-w-[720px] mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <Flame size={20} className="text-[#c97a3d]" />
              <span className="text-[13px] font-semibold tracking-[0.15em] uppercase text-[#c97a3d]">Меню</span>
            </div>
            <h2 className="display text-[clamp(36px,5vw,64px)] font-bold leading-[1.1] tracking-[-0.01em] mb-4">
              Всё меню с ценами
            </h2>
            <p className="text-[17px] leading-relaxed text-[#b8a48f]">Цены актуальные, из Wolt и 2ГИС. Готовим из фермерских продуктов.</p>
          </div>

          {/* Categories */}
          <div className="flex gap-2.5 overflow-x-auto pb-4 mb-12 -mx-6 px-6 lg:mx-0 lg:px-0 scrollbar-hide">
            {menuData.map((cat) => (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                className={`group relative shrink-0 px-5 h-12 rounded-full border transition-all ${activeCategory === cat.id ? 'bg-white text-black border-white' : 'bg-[#1a120e] border-[#2a1f18] hover:border-[#3a2a20] text-[#d4c4b0]'}`}>
                <span className="flex items-center gap-2.5 font-medium text-[14px]">
                  <span className="text-[18px]">{cat.icon}</span>
                  {cat.name}
                </span>
              </button>
            ))}
          </div>

          {/* Menu items */}
          <AnimatePresence mode="wait">
            <motion.div key={activeCategory} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>
              <div className="grid md:grid-cols-2 gap-4 lg:gap-5">
                {menuData.find(c => c.id === activeCategory)?.items.map((item, idx) => (
                  <motion.button key={item.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.03 }}
                    onClick={() => setSelectedItem(item)}
                    className="group relative text-left p-[1px] rounded-[24px] bg-gradient-to-b from-[#2a1f18] to-transparent hover:from-[#c97a3d]/50 transition-all">
                    <div className="relative h-full rounded-[23px] bg-[#14100c] p-6 hover:bg-[#1a140f] transition-colors">
                      <div className="flex items-start gap-4">
                        {item.image && (
                          <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 bg-[#0f0a07]">
                            <img src={item.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-3 mb-1.5">
                            <h3 className="font-semibold text-[17px] leading-snug group-hover:text-[#e8a96a] transition-colors">{item.name}</h3>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {item.popular && <span className="px-2 h-5 grid place-items-center rounded-full bg-[#c97a3d]/15 text-[#e8a96a] text-[10px] font-bold uppercase tracking-wide">Хит</span>}
                              {item.spicy && <span className="w-5 h-5 grid place-items-center rounded-full bg-red-500/15 text-red-400">🌶️</span>}
                            </div>
                          </div>
                          {item.description && <p className="text-[14px] text-[#9a8673] leading-snug mb-3">{item.description}</p>}
                          <div className="flex items-baseline gap-1">
                            <span className="text-[22px] font-bold tracking-tight">{item.price.toLocaleString('ru-RU')}</span>
                            <span className="text-[14px] text-[#9a8673]">₸</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-16 p-6 rounded-[24px] bg-[#c97a3d]/5 border border-[#c97a3d]/15">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Award className="text-[#c97a3d] shrink-0" size={24} />
                <div>
                  <div className="font-semibold">Цены из официального меню Wolt</div>
                  <div className="text-[14px] text-[#b8a48f]">Обновлено: декабрь 2024 • Возможны изменения</div>
                </div>
              </div>
              <a href="https://wolt.com/en/kaz/nur-sultan/restaurant/wah-wah" target="_blank" className="px-5 h-10 grid place-items-center rounded-full bg-[#c97a3d] text-black font-semibold text-[14px] hover:bg-[#e8a96a] transition-colors">
                Заказать доставку
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative py-24 lg:py-32 border-y border-[#1a120e]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="aspect-[4/5] rounded-[32px] overflow-hidden">
                  <img src="/images/interior.jpg" alt="Интерьер" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-8 -right-8 w-48 h-48 rounded-[32px] overflow-hidden border-4 border-[#0f0a07] shadow-2xl hidden lg:block">
                  <img src="/images/khinkali.jpg" alt="Хинкали" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="w-8 h-[2px] bg-[#c97a3d]" />
                <span className="text-[13px] font-semibold tracking-[0.15em] uppercase text-[#c97a3d]">О ресторане</span>
              </div>
              <h2 className="display text-[clamp(32px,4vw,52px)] font-bold leading-[1.15] mb-6">
                Кухней управляет знаменитый грузинский шеф-повар
              </h2>
              <p className="text-[17px] leading-relaxed text-[#d4c4b0] mb-8">
                Wah-Wah — это не просто ресторан, это частичка Грузии в центре Астаны. Мы привезли аутентичные рецепты из Тбилиси, 
                фермерские продукты и грузинское гостеприимство. Каждый хинкали лепится вручную, хачапури печется в дровяной печи, 
                а вино льется рекой.
              </p>
              
              <div className="grid sm:grid-cols-3 gap-6 mb-10">
                {[
                  { value: '4.9', label: 'Рейтинг 2ГИС', sub: '2109 отзывов' },
                  { value: '12:00', label: 'Открытие', sub: 'до 00:00' },
                  { value: '2019', label: 'Год открытия', sub: 'в Астане' },
                ].map((stat) => (
                  <div key={stat.label} className="p-5 rounded-2xl bg-[#1a120e] border border-[#2a1f18]">
                    <div className="text-[32px] font-bold text-[#e8a96a] leading-none mb-1">{stat.value}</div>
                    <div className="text-[14px] font-medium">{stat.label}</div>
                    <div className="text-[12px] text-[#9a8673]">{stat.sub}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                {['VIP-зал', 'Живая музыка', 'Детская комната', 'Летняя терраса', 'Танцпол', 'Банкеты'].map(tag => (
                  <span key={tag} className="px-4 h-9 grid place-items-center rounded-full bg-[#1a120e] border border-[#2a1f18] text-[13px] font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="display text-[clamp(32px,4vw,52px)] font-bold mb-3">Атмосфера</h2>
              <p className="text-[#b8a48f]">506 фото в 2ГИС • Интерьер, блюда, гости</p>
            </div>
            <a href="https://2gis.kz/astana/firm/70000001082663349/tab/photos" target="_blank" className="hidden md:flex items-center gap-2 text-[14px] font-medium hover:text-[#e8a96a] transition-colors">
              Все фото <ChevronDown className="rotate-[-90deg]" size={16} />
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 auto-rows-[200px] lg:auto-rows-[260px]">
            {[
              { src: '/images/hero.jpg', span: 'lg:col-span-2 lg:row-span-2' },
              { src: '/images/khinkali.jpg', span: '' },
              { src: '/images/chkmeruli.jpg', span: '' },
              { src: '/images/interior.jpg', span: '' },
              { src: '/images/shashlik.jpg', span: 'lg:col-span-2' },
            ].map((img, i) => (
              <div key={i} className={`relative group overflow-hidden rounded-[24px] ${img.span}`}>
                <img src={img.src} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-24 lg:py-32 bg-[#14100c] border-y border-[#1a120e]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="max-w-[720px] mb-16">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} className="text-[#c97a3d] fill-[#c97a3d]" />)}
              </div>
              <span className="text-[13px] font-semibold tracking-[0.15em] uppercase text-[#c97a3d]">Отзывы • 1429 в 2ГИС</span>
            </div>
            <h2 className="display text-[clamp(32px,4vw,52px)] font-bold">Гости говорят</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {reviews.map((review) => (
              <div key={review.name} className="group relative p-[1px] rounded-[24px] bg-gradient-to-b from-[#2a1f18] to-transparent">
                <div className="h-full rounded-[23px] bg-[#0f0a07] p-7">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#c97a3d] to-[#8b3a2e] grid place-items-center font-bold text-black">
                        {review.avatar}
                      </div>
                      <div>
                        <div className="font-semibold">{review.name}</div>
                        <div className="text-[12px] text-[#9a8673]">{review.date}</div>
                      </div>
                    </div>
                    <div className="flex gap-0.5">
                      {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} className="text-[#c97a3d] fill-[#c97a3d]" />)}
                    </div>
                  </div>
                  <p className="text-[15px] leading-relaxed text-[#d4c4b0]">"{review.text}"</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a href="https://2gis.kz/astana/firm/70000001082663349/tab/reviews" target="_blank" className="inline-flex items-center gap-2 px-6 h-12 rounded-full border border-[#2a1f18] hover:border-[#c97a3d]/50 font-medium transition-colors">
              Читать все 1429 отзывов в 2ГИС
              <ChevronDown className="rotate-[-90deg]" size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Contacts */}
      <section id="contacts" className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5">
              <h2 className="display text-[clamp(32px,4vw,52px)] font-bold leading-[1.1] mb-6">
                Приходите в гости
              </h2>
              <p className="text-[17px] text-[#b8a48f] leading-relaxed mb-10">
                Проспект Женис, 5 • Сарыарка район. Бронируйте стол заранее — в выходные полная посадка.
              </p>

              <div className="space-y-6">
                {[
                  { icon: MapPin, label: 'Адрес', value: 'пр. Женис, 5, Астана', action: 'https://2gis.kz/astana/geo/70000001082663349', actionLabel: 'Открыть в 2ГИС' },
                  { icon: Phone, label: 'Телефоны', value: '+7 777 500 44 66\n+7 707 611 61 01', action: 'tel:+77775004466', actionLabel: 'Позвонить' },
                  { icon: Mail, label: 'Email', value: 'wahwahoffice@mail.ru', action: 'mailto:wahwahoffice@mail.ru', actionLabel: 'Написать' },
                  { icon: Instagram, label: 'Instagram', value: '@wahwah.astana', action: 'https://instagram.com/wahwah.astana', actionLabel: 'Подписаться' },
                ].map((contact) => (
                  <div key={contact.label} className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#1a120e] border border-[#2a1f18] grid place-items-center shrink-0 mt-0.5">
                      <contact.icon size={20} className="text-[#c97a3d]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[12px] uppercase tracking-wider text-[#9a8673] font-semibold mb-1">{contact.label}</div>
                      <div className="font-medium whitespace-pre-line mb-2">{contact.value}</div>
                      <a href={contact.action} target="_blank" className="inline-flex items-center gap-1 text-[13px] text-[#e8a96a] hover:gap-2 transition-all">
                        {contact.actionLabel} <ChevronDown className="rotate-[-90deg]" size={14} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative rounded-[32px] overflow-hidden bg-[#1a120e] border border-[#2a1f18] h-[520px]">
                <iframe 
                  src="https://widgets.2gis.com/widget?type=firmCard&id=70000001082663349" 
                  className="w-full h-full border-0"
                  title="Wah-Wah на карте"
                />
                <div className="absolute bottom-4 left-4 right-4 flex gap-3">
                  <a href="https://2gis.kz/astana/geo/70000001082663349" target="_blank" className="flex-1 h-12 grid place-items-center rounded-2xl bg-[#0f0a07]/90 backdrop-blur-xl border border-[#2a1f18] font-medium hover:bg-[#0f0a07] transition-colors">
                    <span className="flex items-center gap-2"><Navigation size={18} /> Маршрут в 2ГИС</span>
                  </a>
                  <a href="https://wa.me/77775004466" target="_blank" className="w-12 h-12 grid place-items-center rounded-2xl bg-[#25D366] text-black hover:bg-[#20bd5a] transition-colors">
                    <MessageCircle size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1a120e] py-12">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#c97a3d] to-[#8b3a2e] grid place-items-center">
                <span className="text-lg">🥟</span>
              </div>
              <div>
                <div className="font-bold leading-none">Wah-Wah</div>
                <div className="text-[12px] text-[#9a8673]">© 2024 Ресторан грузинской кухни</div>
              </div>
            </div>
            <div className="flex items-center gap-6 text-[13px] text-[#9a8673]">
              <span>пр. Женис, 5</span>
              <span>•</span>
              <span>Ежедневно 12:00–00:00</span>
              <span>•</span>
              <a href="https://2gis.kz/astana/firm/70000001082663349" target="_blank" className="hover:text-[#e8a96a] transition-colors">2ГИС</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Item Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] grid place-items-center p-4 bg-black/80 backdrop-blur-xl" onClick={() => setSelectedItem(null)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} onClick={e => e.stopPropagation()} className="relative w-full max-w-[480px] rounded-[32px] bg-[#14100c] border border-[#2a1f18] p-8 shadow-2xl">
              <button onClick={() => setSelectedItem(null)} className="absolute top-4 right-4 w-9 h-9 grid place-items-center rounded-full bg-[#1a120e] hover:bg-[#2a1f18] transition-colors">
                <X size={18} />
              </button>
              
              {selectedItem.image && (
                <div className="w-full h-48 rounded-2xl overflow-hidden mb-6">
                  <img src={selectedItem.image} alt="" className="w-full h-full object-cover" />
                </div>
              )}
              
              <div className="flex items-start gap-2 mb-3">
                <h3 className="text-[24px] font-bold leading-tight flex-1">{selectedItem.name}</h3>
                {selectedItem.popular && <span className="px-2.5 h-6 grid place-items-center rounded-full bg-[#c97a3d] text-black text-[11px] font-bold uppercase">Хит</span>}
              </div>
              
              {selectedItem.description && <p className="text-[#b8a48f] mb-6">{selectedItem.description}</p>}
              
              <div className="flex items-baseline justify-between pt-6 border-t border-[#2a1f18]">
                <div>
                  <div className="text-[12px] text-[#9a8673] uppercase tracking-wider font-semibold mb-1">Цена</div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[36px] font-bold leading-none">{selectedItem.price.toLocaleString('ru-RU')}</span>
                    <span className="text-[18px] text-[#9a8673]">₸</span>
                  </div>
                </div>
                <a href="https://wa.me/77775004466" target="_blank" className="px-6 h-12 grid place-items-center rounded-full bg-[#c97a3d] text-black font-semibold hover:bg-[#e8a96a] transition-colors">
                  Заказать
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}