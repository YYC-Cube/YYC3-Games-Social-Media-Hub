import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import archive from './game-library.json'

const paths = {
  game: <><path d="M6.2 7h11.6a3.5 3.5 0 0 1 3.4 2.7l1.1 5a2.7 2.7 0 0 1-4.5 2.6L15 15H9l-2.8 2.3A2.7 2.7 0 0 1 1.7 15l1.1-5.3A3.5 3.5 0 0 1 6.2 7Z"/><path d="M7.5 9.5v4m-2-2h4m6.5-.5h.01m3 2h.01"/></>,
  home: <><path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  bookmark: <path d="M6 5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4-6 4z"/>,
  search: <><circle cx="10.7" cy="10.7" r="6.5"/><path d="m16 16 4 4"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  external: <path d="M7 17 17 7M7 7h10v10"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  play: <path d="M8 5.2a.8.8 0 0 0-1.2.7v12.2a.8.8 0 0 0 1.2.7l10-6.1a.8.8 0 0 0 0-1.4Z" fill="currentColor" stroke="none"/>,
  spark: <><path d="M12 2.8c.9 5.6 3.6 8.3 9.2 9.2-5.6.9-8.3 3.6-9.2 9.2-.9-5.6-3.6-8.3-9.2-9.2 5.6-.9 8.3-3.6 9.2-9.2Z"/><path d="M19 3v4m-2-2h4"/></>,
  flame: <path d="M12 22c-4.4 0-7.5-3-7.5-7 0-3 1.8-5.3 3.8-7 .1 2 .8 3.3 1.9 3.9-.3-4.1 1.5-6.6 3.6-9.9.2 4.2 2.5 5.7 4 7.8 1.1 1.5 1.7 3 1.7 5.2 0 4-3.1 7-7.5 7Zm0 0c-2 0-3.3-1.4-3.3-3.1 0-1.8 1.1-3.1 3.3-5.2 1.3 1.6 3.3 3.3 3.3 5.2 0 1.7-1.3 3.1-3.3 3.1Z"/>,
  social: <><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.6-3.1A7.4 7.4 0 0 1 5 11.5a7.5 7.5 0 1 1 15 0Z"/><path d="M9.5 11.5h.01m3 0h.01m3 0h.01" strokeWidth="2.6"/></>,
  tiktok: <path fill="currentColor" stroke="none" d="M15.6 2h-3.5v13.5a2.7 2.7 0 1 1-2.4-2.7V9.3a6.2 6.2 0 1 0 5.9 6.2V8.6a8.1 8.1 0 0 0 4.5 1.4V6.5A4.5 4.5 0 0 1 15.6 2Z"/>,
  snapchat: <path fill="currentColor" stroke="none" d="M12 2.7c3.1 0 5.1 2.4 5.1 5.2v2.7c0 .6.4.8 1 .6l.7-.3c1.3-.5 2.2.9 1 1.6l-1.5.7c-.5.3-.5.8-.2 1.4.8 1.3 1.9 2.1 3.2 2.5.7.2.8.9.2 1.3-.7.5-1.9.6-2.5.8-.4.2-.4 1.1-1 1.1-.8.1-1.6-.4-2.4-.2-1.1.3-1.9 1.4-3.6 1.4s-2.5-1.1-3.6-1.4c-.8-.2-1.6.3-2.4.2-.6 0-.6-.9-1-1.1-.6-.2-1.8-.3-2.5-.8-.6-.4-.5-1.1.2-1.3 1.3-.4 2.4-1.2 3.2-2.5.3-.6.3-1.1-.2-1.4l-1.5-.7c-1.2-.7-.3-2.1 1-1.6l.7.3c.6.2 1 0 1-.6V7.9c0-2.8 2-5.2 5.1-5.2Z"/>,
  youtube: <path fill="currentColor" stroke="none" fillRule="evenodd" d="M21.6 6.5a2.7 2.7 0 0 0-1.9-1.9C18 4.1 12 4.1 12 4.1s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.2 2 12 2 12s0 3.8.4 5.5a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-5.5.4-5.5s0-3.8-.4-5.5ZM10 15.5v-7l6 3.5-6 3.5Z"/>,
}

type IconName = keyof typeof paths
function Icon({ name, size = 20, className = '' }: { name: IconName; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>{paths[name]}</svg>
}

const categories = ['All', 'Adventure', 'Action', 'Arcade', 'Racing', 'Puzzle', 'Indie'] as const
type Category = typeof categories[number]
type Game = { title: string; category: Exclude<Category, 'All'>; href: string; image: string; color: string }
const official = [
  ['Minecraft', 'Adventure', 'https://www.minecraft.net/', '#364d3b'],
  ['Fortnite', 'Action', 'https://www.fortnite.com/', '#492763'],
  ['Subway Surfers', 'Arcade', 'https://poki.com/en/g/subway-surfers', '#65431c'],
  ['Drive Mad', 'Racing', 'https://poki.com/en/g/drive-mad', '#253c68'],
  ['PAC-MAN', 'Arcade', 'https://www.google.com/logos/2010/pacman10-i.html', '#262f7f'],
  ['Candy Crush Saga', 'Puzzle', 'https://www.king.com/game/candycrush', '#682e57'],
] as const
const popular: Game[] = official.map(([title, category, href, color], i) => ({ title, category, href, color, image: `/art/game-${i}.webp` }))
const roblox: Game = { title: 'Roblox', category: 'Adventure', href: 'https://www.roblox.com/discover', image: '/art/hero.webp', color: '#3f285f' }
const guessCategory = (title: string): Game['category'] => {
  if (/\b(race|racer|racing|kart|drift|rally|drive|driver)\b/i.test(title)) return 'Racing'
  if (/\b(puzzle|chess|sudoku|word|match|memory|logic|minesweeper|solitaire)\b/i.test(title)) return 'Puzzle'
  if (/\b(quest|adventure|dungeon|journey|escape|island)\b/i.test(title)) return 'Adventure'
  if (/\b(fight|battle|shooter|war|attack|defense|defence|survivor|zombie)\b/i.test(title)) return 'Action'
  if (/\b(pinball|breakout|snake|pong|runner|invaders|platformer)\b/i.test(title)) return 'Arcade'
  return 'Indie'
}
const library: Game[] = [...popular, roblox, ...archive.map(([title, href, image], i) => ({
  title, href, image, category: guessCategory(title), color: ['#3e265f', '#233d59', '#57344e', '#254850'][i % 4],
}))]

const socials = [
  { name: 'TikTok', icon: 'tiktok', href: 'https://www.tiktok.com/', color: '#1b2734', ink: '#71f7ed', desc: 'Short videos & trends' },
  { name: 'Snapchat', icon: 'snapchat', href: 'https://web.snapchat.com/', color: '#ffed54', ink: '#221b10', desc: 'Chat with friends' },
  { name: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/', color: '#4a2033', ink: '#ff7594', desc: 'Watch, stream & explore' },
] as const

const navigation = [
  { id: 'discover', label: 'Discover', icon: 'home' },
  { id: 'library', label: 'All Games', icon: 'grid' },
  { id: 'saved', label: 'Favorites', icon: 'bookmark' },
] as const
type View = typeof navigation[number]['id']
const iconBtn = 'inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-line text-muted hover:border-violet-400 hover:text-white'

function Artwork({ game }: { game: Game }) {
  const [failed, setFailed] = useState(false)
  return <div className="relative grid aspect-[1.53] place-items-center overflow-hidden" style={{ backgroundColor: game.color }}>
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_20%,#ffffff25,transparent_68%)]" />
    <Icon name="game" size={38} className="text-white" />
    {game.image && !failed && <img src={game.image} alt="" loading={game.image.startsWith('/') ? 'eager' : 'lazy'} onError={() => setFailed(true)} className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105" />}
  </div>
}

function GameCard({ game, saved, onSave }: { game: Game; saved: boolean; onSave: () => void }) {
  return <article className="group relative min-w-0 overflow-hidden rounded-[15px] border border-line bg-panel transition-colors hover:border-violet-400/65">
    <a href={game.href} target="_blank" rel="noreferrer" aria-label={`Open ${game.title} (opens in a new tab)`} className="block outline-offset-[-3px]!">
      <Artwork game={game} />
      <div className="relative px-3.5 pt-3 pb-3.5">
        <h3 className="truncate pr-5 text-[15px] font-extrabold text-white" title={game.title}>{game.title}</h3>
        <p className="mt-0.5 text-sm text-muted">{game.category}</p>
        <Icon name="external" size={17} className="absolute top-3.5 right-3 text-muted group-hover:text-lilac" />
      </div>
    </a>
    <button type="button" className={`absolute top-1.5 right-1.5 grid size-11 cursor-pointer place-items-center rounded-xl text-white transition-colors ${saved ? 'bg-violet-700' : 'bg-[#15101fde] hover:bg-violet-700'}`} aria-label={`${saved ? 'Remove from' : 'Add to'} favorites: ${game.title}`} aria-pressed={saved} onClick={onSave}>
      <Icon name="bookmark" size={17} className={saved ? 'fill-current' : ''} />
    </button>
  </article>
}

function SectionTitle({ icon, title, description, action }: { icon: IconName; title: string; description: string; action?: ReactNode }) {
  return <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
    <div className="flex min-w-0 items-center gap-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#493167] bg-[#302044] text-lilac"><Icon name={icon} size={21} /></span>
      <div>
        <h2 className="font-display text-[24px] leading-tight font-bold tracking-[-0.035em] text-white sm:text-[27px]">{title}</h2>
        <p className="mt-1 text-sm leading-snug text-muted">{description}</p>
      </div>
    </div>
    {action}
  </div>
}

function SocialCards({ items = socials }: { items?: readonly (typeof socials)[number][] }) {
  return <div className="mt-4 grid gap-3 sm:grid-cols-3">
    {items.map((social) => <a key={social.name} href={social.href} target="_blank" rel="noreferrer" aria-label={`Open ${social.name} (opens in a new tab)`} className="group flex min-w-0 items-center gap-3 rounded-[15px] border border-line bg-panel p-3.5 hover:border-violet-400/65">
      <span className="grid size-12 shrink-0 place-items-center rounded-xl" style={{ background: social.color, color: social.ink }}><Icon name={social.icon} size={25} /></span>
      <span className="min-w-0 flex-1"><span className="block font-extrabold text-white">{social.name}</span><span className="mt-0.5 block text-sm leading-snug text-muted">{social.desc}</span></span>
      <Icon name="external" size={18} className="text-muted group-hover:text-lilac" />
    </a>)}
  </div>
}

function readFavorites(): string[] {
  try {
    const value: unknown = JSON.parse(sessionStorage.getItem('playroom-favorites') ?? '[]')
    return Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === 'string') : []
  } catch { return [] }
}

export default function App() {
  const [view, setView] = useState<View>('discover')
  const [filter, setFilter] = useState<Category>('All')
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(36)
  const [favorites, setFavorites] = useState(readFavorites)
  const [heroFailed, setHeroFailed] = useState(false)
  const search = useRef<HTMLInputElement>(null)
  const term = query.trim().toLowerCase()
  const isSearching = Boolean(term)

  useEffect(() => {
    try { sessionStorage.setItem('playroom-favorites', JSON.stringify(favorites)) } catch { /* Keep favorites in memory. */ }
  }, [favorites])
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        search.current?.focus()
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])

  function navigate(next: View) {
    setView(next)
    setQuery('')
    setFilter('All')
    setLimit(36)
    window.scrollTo(0, 0)
  }
  function toggleFavorite(href: string) {
    setFavorites((prev) => prev.includes(href) ? prev.filter((entry) => entry !== href) : [...prev, href])
  }

  const discovering = view === 'discover' && !isSearching
  const showingPopular = discovering && filter === 'All'
  const matches = (isSearching ? library : view === 'saved' ? library.filter((game) => favorites.includes(game.href)) : showingPopular ? popular : library)
    .filter((game) => (filter === 'All' || game.category === filter) && game.title.toLowerCase().includes(term))
  const matchingSocials = isSearching ? socials.filter((social) => social.name.toLowerCase().includes(term)) : []

  return <div className="min-h-screen bg-canvas text-ink">
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-[218px] flex-col border-r border-line bg-sidebar lg:flex xl:w-[232px]">
      <div className="px-5">
        <button onClick={() => navigate('discover')} className="flex h-[76px] cursor-pointer items-center gap-2.5 rounded-lg text-left">
          <span className="grid size-10 place-items-center rounded-xl bg-[#7540d9] text-white shadow-[0_4px_18px_#7340d942]"><Icon name="game" size={23} /></span>
          <span className="font-display text-[25px] font-bold tracking-[-0.065em] text-white">Playroom<span className="text-[#b68aff]">.</span></span>
        </button>
      </div>
      <nav aria-label="Main navigation" className="mt-5 space-y-8 px-3.5">
        <div>
          <p className="mb-2 px-3 text-xs font-extrabold tracking-[0.17em] text-muted uppercase">Menu</p>
          {navigation.map((item) => <button key={item.id} onClick={() => navigate(item.id)} aria-current={!isSearching && view === item.id ? 'page' : undefined} className={`mb-1 flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl border px-3 text-sm font-bold ${!isSearching && view === item.id ? 'border-[#493267] bg-[#32204a] text-[#e6d7ff]' : 'border-transparent text-muted hover:bg-panel hover:text-white'}`}>
            <Icon name={item.icon} size={19} />{item.label}
            {item.id === 'saved' && favorites.length > 0 && <span className="ml-auto text-xs text-lilac">{favorites.length}</span>}
          </button>)}
        </div>
        <div>
          <p className="mb-2 px-3 text-xs font-extrabold tracking-[0.17em] text-muted uppercase">Socials</p>
          {socials.map((social) => <a key={social.name} href={social.href} target="_blank" rel="noreferrer" aria-label={`${social.name} (opens in a new tab)`} className="group mb-1 flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-bold text-muted hover:bg-panel hover:text-white"><Icon name={social.icon} size={19} />{social.name}<Icon name="external" size={15} className="ml-auto text-muted group-hover:text-white" /></a>)}
        </div>
      </nav>
      <div className="mt-auto p-4">
        <div className="flex items-center gap-2.5 rounded-xl border border-line bg-panel px-3 py-3.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#32204a] text-lilac"><Icon name="spark" size={16} /></span>
          <div><p className="text-sm font-extrabold text-white">Game on.</p><p className="text-sm text-muted">Your digital hangout</p></div>
        </div>
      </div>
    </aside>

    <div className="lg:ml-[218px] xl:ml-[232px]">
      <header className="border-b border-line bg-sidebar">
        <div className="mx-auto flex min-h-[76px] max-w-[1560px] items-center gap-3 px-4 sm:px-7 lg:px-8">
          <button onClick={() => navigate('discover')} aria-label="Playroom home" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl bg-[#7540d9] text-white lg:hidden"><Icon name="game" size={23} /></button>
          <div className="relative flex min-w-0 max-w-[455px] flex-1 items-center rounded-xl border border-line bg-canvas focus-within:border-lilac">
            <Icon name="search" size={19} className="pointer-events-none absolute left-3.5 text-muted" />
            <input ref={search} type="search" value={query} aria-label="Search games and apps" placeholder="Search games or apps..." onChange={(event) => { setQuery(event.target.value); setFilter('All'); setLimit(36) }} className="h-11 w-full min-w-0 rounded-xl px-11 text-sm text-white outline-none! placeholder:text-muted [&::-webkit-search-cancel-button]:appearance-none sm:pr-16" />
            {query ? <button onClick={() => { setQuery(''); search.current?.focus() }} aria-label="Clear search" className="absolute right-0 grid size-11 cursor-pointer place-items-center rounded-xl text-muted hover:text-white"><Icon name="close" size={17} /></button> : <kbd className="pointer-events-none absolute right-2.5 hidden rounded-md border border-line bg-panel px-1.5 py-0.5 font-sans text-xs text-muted sm:block">Ctrl K</kbd>}
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-[#3c2c50] bg-[#251a36] px-3 py-1.5 text-xs font-extrabold tracking-[0.08em] text-[#e3d0ff] uppercase sm:inline-flex"><span className="size-1.5 rounded-full bg-[#be95ff]" />500+ Games</span>
            <button title="Favorites" aria-label="View favorites" onClick={() => navigate('saved')} className={`${iconBtn} cursor-pointer bg-panel ${view === 'saved' && !isSearching ? 'text-lilac' : ''}`}><Icon name="bookmark" size={19} /></button>
          </div>
        </div>
        <nav aria-label="Main navigation" className="flex gap-1 px-4 pb-2 sm:px-7 lg:hidden">
          {navigation.map((item) => <button key={item.id} onClick={() => navigate(item.id)} aria-current={!isSearching && view === item.id ? 'page' : undefined} className={`flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-sm font-bold sm:px-3 ${!isSearching && view === item.id ? 'bg-[#32204a] text-[#e6d7ff]' : 'text-muted hover:text-white'}`}><Icon name={item.icon} size={17} />{item.label}</button>)}
        </nav>
      </header>

      <main className="mx-auto max-w-[1560px] px-4 pt-6 pb-8 sm:px-7 lg:px-8 lg:pt-7">
        {discovering && <section aria-labelledby="featured-title" className="relative isolate flex min-h-[352px] items-center overflow-hidden rounded-[23px] border border-[#503467] bg-[#21132f] sm:min-h-[350px] xl:min-h-[368px]">
          {!heroFailed && <img alt="" src="/art/hero.webp" onError={() => setHeroFailed(true)} className="absolute inset-0 -z-20 size-full object-cover object-[62%_center] sm:object-[center_52%]" />}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#180e27] via-[#180e27e8] to-[#180e2730] sm:from-[#180e27] sm:via-[#180e2770] sm:to-transparent" />
          <div className="max-w-[470px] px-6 py-8 sm:px-10 lg:px-11">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7853a1] bg-[#332048] px-3 py-1.5 text-xs font-extrabold tracking-[0.12em] text-[#eadbff] uppercase"><Icon name="spark" size={14} />Featured Game</span>
            <h1 id="featured-title" className="mt-3 font-display text-[58px] leading-[0.98] font-bold tracking-[-0.075em] text-white sm:text-[70px] xl:text-[76px]">Roblox</h1>
            <p className="mt-4 max-w-[345px] text-[15px] leading-relaxed font-medium text-[#e5dcef] sm:text-base">Jump into millions of player-made worlds. Play, create, and explore with friends.</p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#bc97ff] px-5 text-sm font-extrabold text-[#1e1132] shadow-[0_6px_26px_#9364ec40] hover:bg-[#d5bdff]" href={roblox.href} target="_blank" rel="noreferrer" aria-label="Play Roblox (opens in a new tab)"><Icon name="play" size={19} />Play Roblox<Icon name="external" size={16} /></a>
              <button type="button" onClick={() => toggleFavorite(roblox.href)} aria-label={favorites.includes(roblox.href) ? 'Remove Roblox from favorites' : 'Add Roblox to favorites'} aria-pressed={favorites.includes(roblox.href)} className="grid size-12 cursor-pointer place-items-center rounded-xl border border-[#72578e] bg-[#2d1c40] text-white hover:bg-[#492e64]"><Icon name="bookmark" className={favorites.includes(roblox.href) ? 'fill-current' : ''} /></button>
            </div>
          </div>
        </section>}

        <section aria-label={isSearching ? 'Search results' : 'Games'} className={discovering ? 'mt-7' : 'mt-1'}>
          <SectionTitle
            icon={isSearching ? 'search' : view === 'saved' ? 'bookmark' : discovering ? 'flame' : 'grid'}
            title={isSearching ? 'Search Results' : view === 'saved' ? 'Favorites' : discovering ? 'Popular Games' : 'All Games'}
            description={isSearching ? `${matches.length} ${matches.length === 1 ? 'game' : 'games'}${matchingSocials.length ? ` · ${matchingSocials.length} ${matchingSocials.length === 1 ? 'app' : 'apps'}` : ''} found` : view === 'saved' ? 'Your saved games for this browser tab.' : discovering ? 'Fan favorites, ready to jump into.' : `${library.length} games to explore, from big hits to indie finds.`}
            action={discovering && <button onClick={() => navigate('library')} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-1 text-sm font-extrabold text-lilac hover:text-white">View all games<Icon name="arrow" size={18} /></button>}
          />
          {!isSearching && view !== 'saved' && <div aria-label="Filter by category" className="mt-4 flex flex-wrap items-center gap-2">
            {categories.map((item) => <button key={item} aria-pressed={filter === item} onClick={() => { setFilter(item); setLimit(36) }} className={`min-h-11 cursor-pointer rounded-xl border px-3.5 text-sm font-bold sm:px-4 ${filter === item ? 'border-[#805abc] bg-[#3b2559] text-[#efe4ff]' : 'border-line bg-panel text-muted hover:border-violet-400/65 hover:text-white'}`}>{item === 'All' ? 'All Games' : item}</button>)}
          </div>}
          {matches.length > 0 && <div className={`grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-6 ${isSearching || view === 'saved' ? 'mt-5' : 'mt-3.5'}`}>
            {matches.slice(0, limit).map((game) => <GameCard key={game.href} game={game} saved={favorites.includes(game.href)} onSave={() => toggleFavorite(game.href)} />)}
          </div>}
          {matches.length === 0 && matchingSocials.length === 0 && <div className="mt-6 rounded-2xl border border-line bg-panel px-6 py-12 text-center">
            <Icon name={view === 'saved' && !isSearching ? 'bookmark' : 'search'} size={32} className="mx-auto mb-4 text-lilac" />
            <p className="font-extrabold text-white">{view === 'saved' && !isSearching ? 'Nothing saved yet' : 'No matches found'}</p>
            <p className="mt-2 text-sm text-muted">{view === 'saved' && !isSearching ? 'Use the bookmark on any game to save it here.' : 'Try a different search or category.'}</p>
            <button onClick={() => navigate('library')} className="mt-4 min-h-11 cursor-pointer rounded-xl border border-line px-4 text-sm font-bold text-lilac hover:border-lilac">Browse all games</button>
          </div>}
          {matches.length > limit && <div className="mt-6 flex flex-col items-center gap-2 text-sm text-muted">
            <button onClick={() => setLimit((prev) => prev + 36)} className="min-h-11 cursor-pointer rounded-xl border border-[#68489b] bg-[#35224e] px-5 font-extrabold text-[#efe4ff] hover:bg-[#492e64]">Show more games</button>
            <p aria-live="polite">Showing {limit} of {matches.length} games</p>
          </div>}
        </section>

        {(discovering || matchingSocials.length > 0) && <section aria-label="Social apps" className="mt-7">
          <SectionTitle icon="social" title="Social Hub" description="Your favorite apps, one click away." />
          <SocialCards items={discovering ? socials : matchingSocials} />
        </section>}

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-sm text-muted">
          <span>Playroom · Games and apps open on their own sites.</span>
          <a className="inline-flex min-h-11 items-center gap-1.5 rounded-md text-lilac hover:text-white" href="https://js13kgames.com/" target="_blank" rel="noreferrer">Indie archive by js13kGames<Icon name="external" size={15} /></a>
        </footer>
      </main>
    </div>
  </div>
}
