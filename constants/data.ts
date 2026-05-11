export interface TeamMember {
  name: string
  position: string
  image: string
}

export const teamMembers: TeamMember[] = [
  { name: 'Thys de Beer', position: 'Eighth Man', image: '/images/profile-icon.png' },
  { name: 'JC van Rooyen', position: 'Lock', image: '/images/profile-icon.png' },
  { name: 'Mogalusi Tlabo', position: 'Back', image: '/images/profile-icon.png' },
  { name: 'Sergio Da Costa', position: 'Center', image: '/images/profile-icon.png' },
]

export interface Match {
  date: string
  opponent: string
  location: string
  time: string
  event?: string
  entry?: string
}

export const upcomingMatches: Match[] = [
  { date: '2025-11-15', opponent: 'Naboomspruit Rugbyklub', location: 'Home (friendly)', time: '15:00', event: 'Ten bate van Naboom Tuiste', entry: 'R20 at gate' },
  { date: '2025-12-06', opponent: 'Young Guns vs Old Guns', location: 'Noordelikes Club', time: '09:00', event: 'Gates open 09:00', entry: 'R20 Entry' },
]

export interface Result {
  date: string
  opponent: string
  result: string
  detail: string
}

export const recentResults: Result[] = [
  { date: '2025-07-26', opponent: 'Northam (Rhinos)', result: 'First team lost 0-71', detail: 'Northam 71 - 0 Noordelikes' },
  { date: '2025-07-26', opponent: 'Northam', result: 'Second team lost 0-69', detail: 'Northam 69 - 0 Noordelikes' },
  { date: '2025-07-26', opponent: 'Northam', result: 'Third team WON 26-24', detail: 'Noordelikes 26 - 24 Northam (defending champions)' },
]

export interface NewsItem {
  title: string
  date: string
  excerpt: string
  image: string
  source: string
}

export const newsItems: NewsItem[] = [
  {
    title: 'Mixed fortunes for Noordelikes',
    date: '2025-07-31',
    excerpt: 'Third team beats Northam 26-24, first and second teams suffer heavy defeats. “Third team showed true commitment,” says Johan van Ravesteyn.',
    image: '/images/news-observer.jpg',
    source: 'Observer Sport',
  },
  {
    title: 'In Wegelower vir noordelijk',
    date: '2025-08-15',
    excerpt: 'Sergio Da Costa, Trys de Beer in action. Tweeds Noordelijke Lijn Nokwa 34:27. “Nolyns gavye die beurs punt.”',
    image: '/images/news-wegelower.jpg',
    source: 'Martha Swanepoel',
  },
]

export interface GalleryImage {
  src: string
  alt: string
}

export const galleryImages: GalleryImage[] = [
  { src: '/images/logo.png', alt: 'Pietersburg Noordelikes Logo' },
  { src: 'https://www.youtube.com/watch?v=EZewDvvLTpg', alt: 'YouTube Video - Noordelikes Rugby Club' },
  { src: '/images/65376-epx.jpg', alt: 'EPX • NETSTAN' },
  { src: '/images/55281-friendly.jpg', alt: 'Friendly vs Naboomspruit 15 Nov 2025, Beesloop Basaar' },
  { src: '/images/24207-observer.jpg', alt: 'Observer Sport - JC van Rooyen lineout' },
  { src: '/images/21743-wegelower.jpg', alt: 'Wegelower clip - Sergio Da Costa' },
]