window.FILMYFLY_DATA = (() => {
  'use strict';

  /**
   * Optional base URL for real media mirrors (kept unset by default).
   * When empty, download buttons show the interactive quality selector
   * and allow downloading a sample metadata text sheet.
   */
  const SITE_CONFIG = {
    siteName: 'FilmyFly',
    noticeDomainPrimary: 'FilmyFly.immo',
    noticeDomainSecondary: 'FilmyFly.Net',
    itemsPerPage: 12,
    downloadMirrorBaseUrl: '',
  };

  // Exact 12 categories from filmyfly.ml
  const CATEGORIES = [
    { id: 1, slug: 'animation-movies', name: 'Animation Movies', color: '#006F43' },
    { id: 2, slug: 'bollywood-hindi-movies', name: 'Bollywood Hindi Movies', color: '#0000CC' },
    { id: 3, slug: 'hollywood-hindi-movies', name: 'Hollywood Hindi Movies', color: '#B000B0' },
    { id: 4, slug: 'hq-dubbed-movies-uncut', name: 'HQ Dubbed Movies (UnCut)', color: '#8A6500' },
    { id: 5, slug: 'hq-dubbed-movies-uncut-alt', name: 'HQ Dubbed Movies UnCut', color: '#8A6500', aliasOf: 'hq-dubbed-movies-uncut' },
    { id: 6, slug: 'hq-hindi-dub-movie-ads', name: 'HQ Hindi Dub Movie [With ads]', color: '#C40000' },
    { id: 7, slug: 'imdb-top-movies', name: 'imdb Top Movies', color: '#8A6500' },
    { id: 8, slug: 'japanese-anime', name: 'Japanese Anime', color: '#B000B0' },
    { id: 9, slug: 'marvel-hollywood-movies', name: 'Marvel Hollywood Movies', color: '#C40000' },
    { id: 10, slug: 'punjabi-movies', name: 'Punjabi Movies', color: '#2D7117' },
    { id: 11, slug: 'south-hindi-dubbed-movie', name: 'South Hindi Dubbed Movie', color: '#06691F' },
    { id: 12, slug: 'web-series', name: 'Web Series', color: '#2D7117' },
  ];

  // Sample catalog spanning all 12 categories (36 items, 4 trending)
  const MOVIES = [
    // --- Trending (4) ---
    {
      id: 1001,
      trending: true,
      title: 'Operation Meridian (2026) (Hindi + Tamil) Dual Audio UnCut South Movie HD ESub',
      shortTitle: 'OPERATION MERIDIAN',
      year: '2026',
      categorySlug: 'south-hindi-dubbed-movie',
      categoryName: 'South Hindi Dubbed Movie',
      color: '#06691F',
      palette: ['#1b2a1f', '#2f6d3b', '#f0c451'],
      genre: 'Action, Thriller, Espionage',
      duration: '2h 28min',
      releaseDate: '14 November 2026',
      language: 'Hindi + Tamil (Dual Audio)',
      starcast: 'Vikram Nair, Meera Krishnan, Arjun Dev, Prakash Rao',
      size: '420MB / 1.1GB / 2.4GB / 5.2GB',
      description: 'An undercover intelligence officer uncovers a double-agent network spanning Chennai and Colombo, racing against a 48-hour deadline to stop a maritime blackout.',
      tags: ['South Hindi Dubbed', 'Dual Audio', 'Action 2026', 'UnCut HD', 'ESub'],
    },
    {
      id: 1002,
      trending: true,
      title: 'Surya Vansham Chronicles (2026) Bollywood Hindi Movie HD ESub',
      shortTitle: 'SURYA VANSHAM',
      year: '2026',
      categorySlug: 'bollywood-hindi-movies',
      categoryName: 'Bollywood Hindi Movies',
      color: '#0000CC',
      palette: ['#1b1838', '#7c2424', '#ffb74d'],
      genre: 'Epic, Drama, Action',
      duration: '2h 41min',
      releaseDate: '28 October 2026',
      language: 'Hindi (Original Audio)',
      starcast: 'Rohan Malhotra, Kiara Sen, Kabir Verma, Ashutosh Deshmukh',
      size: '480MB / 1.3GB / 2.8GB / 6.1GB',
      description: 'A sweeping historical drama following a young royal strategist who unites rival provinces during a century-defining siege.',
      tags: ['Bollywood 2026', 'Hindi Movie', 'HD ESub', 'Historical Epic'],
    },
    {
      id: 1003,
      trending: true,
      title: 'Skyline Heist 2 (2026) Bollywood Hindi Movie HD ESub',
      shortTitle: 'SKYLINE HEIST 2',
      year: '2026',
      categorySlug: 'bollywood-hindi-movies',
      categoryName: 'Bollywood Hindi Movies',
      color: '#0000CC',
      palette: ['#0f2438', '#1f5f8b', '#56d1dc'],
      genre: 'Crime, Thriller, Mystery',
      duration: '2h 12min',
      releaseDate: '05 December 2026',
      language: 'Hindi',
      starcast: 'Siddharth Roy, Tara Kapoor, Neil Deshpande',
      size: '390MB / 980MB / 2.1GB / 4.8GB',
      description: 'Two former flight crew accomplices are forced back together when a diplomatic courier flight vanishes over the Arabian Sea.',
      tags: ['Bollywood Thriller', 'Heist Movie', 'Hindi HD', '2026'],
    },
    {
      id: 1004,
      trending: true,
      title: 'Echoes of Winter S02 (2026) (Hindi HQ + English) Dual Audio Completed Web Series HEVC ESub {Episode-08}',
      shortTitle: 'ECHOES OF WINTER S02',
      year: '2026',
      categorySlug: 'web-series',
      categoryName: 'Web Series',
      color: '#2D7117',
      palette: ['#15201a', '#354f3c', '#a9d6a0'],
      genre: 'Sci-Fi, Mystery, Drama',
      duration: '8 Episodes (50min each)',
      releaseDate: '19 November 2026',
      language: 'Hindi + English (Dual Audio)',
      starcast: 'Lukas Brandt, Clara Hoffman, Elena Weiss, Jonas Keller',
      size: '1.4GB / 3.2GB / 6.8GB (Complete Season)',
      description: 'In a fog-bound mountain town, a second temporal anomaly links four families across three decades as they try to break a repeating cycle.',
      tags: ['Web Series', 'Dual Audio', 'HEVC', 'Completed Season', 'Sci-Fi'],
    },

    // --- Latest / All Categories ---
    {
      id: 1005,
      title: 'Midnight Sentinel (2026) (Hindi + English) Dual Audio Hollywood Movie BluRay HD ESub',
      shortTitle: 'MIDNIGHT SENTINEL',
      year: '2026',
      categorySlug: 'hollywood-hindi-movies',
      categoryName: 'Hollywood Hindi Movies',
      color: '#B000B0',
      palette: ['#240b2c', '#6e1d7a', '#ff6ec7'],
      genre: 'Action, Crime, Neo-Noir',
      duration: '2h 04min',
      releaseDate: '12 November 2026',
      language: 'Hindi + English (Dual Audio)',
      starcast: 'Marcus Cole, Hannah Brooks, David Mercer',
      size: '410MB / 1.0GB / 2.2GB / 5.0GB',
      description: 'A retired harbor inspector takes on a corrupt logistics syndicate after his brother disappears on a midnight cargo run.',
      tags: ['Hollywood Hindi', 'BluRay HD', 'Dual Audio', 'Action'],
    },
    {
      id: 1006,
      title: 'Red Horizon (2026) (Hindi + Malayalam) Dual Audio UnCut South Movie HD ESub',
      shortTitle: 'RED HORIZON',
      year: '2026',
      categorySlug: 'south-hindi-dubbed-movie',
      categoryName: 'South Hindi Dubbed Movie',
      color: '#C40000',
      palette: ['#380c0c', '#991b1b', '#fbbf24'],
      genre: 'Adventure, Survival, Drama',
      duration: '2h 19min',
      releaseDate: '21 November 2026',
      language: 'Hindi + Malayalam (Dual Audio)',
      starcast: 'Nikhil Menon, Ananya Pillai, Suresh Varma',
      size: '430MB / 1.1GB / 2.3GB / 4.9GB',
      description: 'A coastal rescue crew braves a record cyclone to locate a drifting research vessel carrying critical seismic data.',
      tags: ['South Hindi Dubbed', 'Malayalam Dubbed', 'UnCut', '2026'],
    },
    {
      id: 1007,
      title: 'Starlight Kingdom (2026) (Hindi + English) Dual Audio Animation Movie HD ESub',
      shortTitle: 'STARLIGHT KINGDOM',
      year: '2026',
      categorySlug: 'animation-movies',
      categoryName: 'Animation Movies',
      color: '#006F43',
      palette: ['#0c2b2e', '#117a65', '#76f7bf'],
      genre: 'Animation, Family, Fantasy',
      duration: '1h 42min',
      releaseDate: '03 December 2026',
      language: 'Hindi + English (Dual Audio)',
      starcast: 'Voice Cast: Maya Lin, Noah Patel, Claire Bennett',
      size: '320MB / 850MB / 1.8GB / 3.9GB',
      description: 'A young lantern-maker and her mechanical owl embark on an aerial voyage to relight a fading constellation above their floating city.',
      tags: ['Animation Movies', 'Family', 'Dual Audio', 'HD ESub'],
    },
    {
      id: 1008,
      title: 'Pind Di Shaan (2026) Punjabi Movie Full HD ESub',
      shortTitle: 'PIND DI SHAAN',
      year: '2026',
      categorySlug: 'punjabi-movies',
      categoryName: 'Punjabi Movies',
      color: '#2D7117',
      palette: ['#1e3312', '#4c8c2b', '#facc15'],
      genre: 'Comedy, Family, Drama',
      duration: '2h 08min',
      releaseDate: '16 October 2026',
      language: 'Punjabi (ESub)',
      starcast: 'Harpreet Gill, Simran Kaur, Gurpreet Sandhu',
      size: '380MB / 990MB / 2.0GB / 4.2GB',
      description: 'When a sleepy Punjab village unexpectedly hosts an international kabaddi tournament, two rival families must team up to pull off the event.',
      tags: ['Punjabi Movies', 'Comedy 2026', 'Full HD', 'ESub'],
    },
    {
      id: 1009,
      title: 'Iron Vanguard: Quantum Rift (2026) (Hindi + English) Dual Audio Marvel Style Sci-Fi Movie HD ESub',
      shortTitle: 'IRON VANGUARD',
      year: '2026',
      categorySlug: 'marvel-hollywood-movies',
      categoryName: 'Marvel Hollywood Movies',
      color: '#C40000',
      palette: ['#2e0b16', '#9b111e', '#f59e0b'],
      genre: 'Action, Sci-Fi, Superhero',
      duration: '2h 24min',
      releaseDate: '01 November 2026',
      language: 'Hindi + English (Dual Audio)',
      starcast: 'Chris Vance, Elena Vance, Samuel Pierce',
      size: '460MB / 1.2GB / 2.6GB / 6.0GB',
      description: 'An orbital defense squad reunites to seal a collapsing quantum rift threatening to merge parallel Earth timelines.',
      tags: ['Marvel Hollywood Movies', 'Sci-Fi', 'Dual Audio', '4K HD'],
    },
    {
      id: 1010,
      title: 'Blade of Sakura S01 (2026) (Hindi + Japanese) Dual Audio Anime Series HD ESub {Episode-12}',
      shortTitle: 'BLADE OF SAKURA',
      year: '2026',
      categorySlug: 'japanese-anime',
      categoryName: 'Japanese Anime',
      color: '#B000B0',
      palette: ['#2a1029', '#8a236b', '#fda4af'],
      genre: 'Anime, Action, Fantasy',
      duration: '12 Episodes (24min each)',
      releaseDate: '10 November 2026',
      language: 'Hindi + Japanese (Dual Audio)',
      starcast: 'Voice Cast: Kenji Sato, Aoi Takahashi, Renji Mori',
      size: '950MB / 2.1GB / 4.4GB (Complete)',
      description: 'An apprentice swordsmith discovers an ancient spirit blade that only awakens under the spring blossom eclipse.',
      tags: ['Japanese Anime', 'Dual Audio Anime', 'Completed', 'HD ESub'],
    },
    {
      id: 1011,
      title: 'The Verdict of 1994 (2025) (Hindi + English) Dual Audio IMDb Top Rated Drama BluRay HD',
      shortTitle: 'THE VERDICT OF 1994',
      year: '2025',
      categorySlug: 'imdb-top-movies',
      categoryName: 'imdb Top Movies',
      color: '#8A6500',
      palette: ['#241d0f', '#785a1c', '#fde68a'],
      genre: 'Drama, Courtroom, Biography',
      duration: '2h 18min',
      releaseDate: '18 September 2025',
      language: 'Hindi + English (Dual Audio)',
      starcast: 'Arthur Sterling, Evelyn Shaw, Michael Grant',
      size: '400MB / 1.1GB / 2.3GB / 4.9GB',
      description: 'Based on a landmark civic trial, a small-town public defender challenges a decades-old cover-up with a single archived ledger.',
      tags: ['imdb Top Movies', 'BluRay', 'Dual Audio', 'Drama'],
    },
    {
      id: 1012,
      title: 'Deccan Fury (2026) (Hindi + Telugu) HQ UnCut Dubbed Movie HD ESub',
      shortTitle: 'DECCAN FURY',
      year: '2026',
      categorySlug: 'hq-dubbed-movies-uncut',
      categoryName: 'HQ Dubbed Movies (UnCut)',
      color: '#8A6500',
      palette: ['#2c1c0b', '#92400e', '#fcd34d'],
      genre: 'Action, Mass Drama',
      duration: '2h 31min',
      releaseDate: '09 December 2026',
      language: 'Hindi HQ + Telugu (UnCut)',
      starcast: 'Karthik Reddy, Pooja Rao, Jagapathi Verma',
      size: '440MB / 1.2GB / 2.5GB',
      description: 'A fearless railway union leader stands against land grabbers in an action-packed uncut rural saga.',
      tags: ['HQ Dubbed Movies (UnCut)', 'Telugu Dubbed', 'Action', '2026'],
    },
    {
      id: 1013,
      title: 'Thunder Strike (2026) HQ Hindi Dubbed Action Movie [With Ads] HD',
      shortTitle: 'THUNDER STRIKE',
      year: '2026',
      categorySlug: 'hq-hindi-dub-movie-ads',
      categoryName: 'HQ Hindi Dub Movie [With ads]',
      color: '#C40000',
      palette: ['#290f12', '#b91c1c', '#fca5a5'],
      genre: 'Action, Adventure',
      duration: '1h 58min',
      releaseDate: '02 December 2026',
      language: 'Hindi (HQ Dub)',
      starcast: 'Liam Mercer, Sofia Alvarez, Ray Chen',
      size: '370MB / 920MB / 1.9GB',
      description: 'An alpine rescue pilot intercepts a high-altitude smuggling ring operating out of an abandoned weather station.',
      tags: ['HQ Hindi Dub', 'Action 2026', 'HD'],
    },
    {
      id: 1014,
      title: 'Monsoon Express (2026) Bollywood Hindi Comedy Drama HD ESub',
      shortTitle: 'MONSOON EXPRESS',
      year: '2026',
      categorySlug: 'bollywood-hindi-movies',
      categoryName: 'Bollywood Hindi Movies',
      color: '#0000CC',
      palette: ['#10203a', '#1d4ed8', '#93c5fd'],
      genre: 'Comedy, Romance, Road Trip',
      duration: '2h 06min',
      releaseDate: '24 October 2026',
      language: 'Hindi',
      starcast: 'Aarav Joshi, Rhea Deshmukh, Pankaj Tiwari',
      size: '360MB / 940MB / 2.0GB',
      description: 'Three strangers miss their connecting train in Konkan and end up sharing a vintage van on a chaotic monsoon journey to Goa.',
      tags: ['Bollywood Hindi Movies', 'Comedy', 'Road Trip', '2026'],
    },
    {
      id: 1015,
      title: 'Kaveri Rising (2026) (Hindi + Kannada) Dual Audio UnCut South Movie HD ESub',
      shortTitle: 'KAVERI RISING',
      year: '2026',
      categorySlug: 'south-hindi-dubbed-movie',
      categoryName: 'South Hindi Dubbed Movie',
      color: '#06691F',
      palette: ['#0f291c', '#15803d', '#86efac'],
      genre: 'Action, Historical, Drama',
      duration: '2h 35min',
      releaseDate: '11 October 2026',
      language: 'Hindi + Kannada (Dual Audio)',
      starcast: 'Darshan Hegde, Shruti Gowda, Raghu Bhat',
      size: '450MB / 1.2GB / 2.6GB',
      description: 'A village hydrologist uncovers an ancient irrigation blueprint while defending her watershed from illegal mining.',
      tags: ['South Hindi Dubbed Movie', 'Kannada Dubbed', 'UnCut', 'HD'],
    },
    {
      id: 1016,
      title: 'Neon Protocol (2026) (Hindi + English) Dual Audio Hollywood Sci-Fi Thriller BluRay HD',
      shortTitle: 'NEON PROTOCOL',
      year: '2026',
      categorySlug: 'hollywood-hindi-movies',
      categoryName: 'Hollywood Hindi Movies',
      color: '#B000B0',
      palette: ['#1a0b2e', '#7e22ce', '#38bdf8'],
      genre: 'Sci-Fi, Cyberpunk, Thriller',
      duration: '2h 09min',
      releaseDate: '29 November 2026',
      language: 'Hindi + English (Dual Audio)',
      starcast: 'Ethan Cross, Naomi Sato, Victor Hale',
      size: '410MB / 1.05GB / 2.3GB',
      description: 'A forensic systems analyst discovers an autonomous city-grid AI has begun rewriting transit logs to hide a corporate whistleblower.',
      tags: ['Hollywood Hindi Movies', 'Sci-Fi', 'BluRay HD', 'Dual Audio'],
    },
    {
      id: 1017,
      title: 'Delhi Crime Files S03 (2026) Hindi Completed Web Series HD ESub {All 6 Episodes}',
      shortTitle: 'DELHI CRIME FILES S03',
      year: '2026',
      categorySlug: 'web-series',
      categoryName: 'Web Series',
      color: '#2D7117',
      palette: ['#1c241b', '#3f6212', '#bef264'],
      genre: 'Crime, Procedural, Thriller',
      duration: '6 Episodes (46min each)',
      releaseDate: '07 December 2026',
      language: 'Hindi',
      starcast: 'Meenakshi Rao, Vikramjit Singh, Deepak Mehra',
      size: '1.1GB / 2.6GB / 5.4GB',
      description: 'A special investigation unit tracks a cyber-extortion ring using deepfake voice calls across North India.',
      tags: ['Web Series', 'Hindi Web Series', 'Thriller', '2026'],
    },
    {
      id: 1018,
      title: 'Cloud Pirates of Zephyr (2025) (Hindi + English) Animation Adventure HD ESub',
      shortTitle: 'CLOUD PIRATES',
      year: '2025',
      categorySlug: 'animation-movies',
      categoryName: 'Animation Movies',
      color: '#006F43',
      palette: ['#0b2938', '#0284c7', '#fde047'],
      genre: 'Animation, Adventure, Comedy',
      duration: '1h 36min',
      releaseDate: '15 August 2025',
      language: 'Hindi + English (Dual Audio)',
      starcast: 'Voice Cast: Leo Carter, Zara Khan, Toby Miller',
      size: '310MB / 820MB / 1.7GB',
      description: 'A clumsy sky-ship navigator accidentally swaps maps with a legendary airship crew and must race them to the Cloud Archipelago.',
      tags: ['Animation Movies', 'Dual Audio', 'Adventure', 'Family'],
    },
    {
      id: 1019,
      title: 'Cyber Ronin 2099 (2026) (Hindi + Japanese) Dual Audio Anime Movie HD ESub',
      shortTitle: 'CYBER RONIN 2099',
      year: '2026',
      categorySlug: 'japanese-anime',
      categoryName: 'Japanese Anime',
      color: '#B000B0',
      palette: ['#1f0c24', '#9d174d', '#67e8f9'],
      genre: 'Anime, Cyberpunk, Action',
      duration: '1h 54min',
      releaseDate: '19 October 2026',
      language: 'Hindi + Japanese (Dual Audio)',
      starcast: 'Voice Cast: Haruto Mori, Yuki Shimizu, Daichi Oda',
      size: '350MB / 910MB / 2.0GB',
      description: 'In a rain-drenched neo-Tokyo, a lone android bodyguard escorts a memory courier across seven walled districts.',
      tags: ['Japanese Anime', 'Anime Movie', 'Dual Audio', 'Cyberpunk'],
    },
    {
      id: 1020,
      title: 'Cosmic Guardians: Nova Prime (2026) (Hindi + English) Dual Audio Marvel Style HD ESub',
      shortTitle: 'COSMIC GUARDIANS',
      year: '2026',
      categorySlug: 'marvel-hollywood-movies',
      categoryName: 'Marvel Hollywood Movies',
      color: '#C40000',
      palette: ['#240c1f', '#be123c', '#38bdf8'],
      genre: 'Action, Space Opera, Sci-Fi',
      duration: '2h 16min',
      releaseDate: '04 October 2026',
      language: 'Hindi + English (Dual Audio)',
      starcast: 'Ryan Mercer, Zoe Vance, Idris Clarke',
      size: '440MB / 1.15GB / 2.5GB',
      description: 'A ragtag squadron of deep-space scavengers intercepts a beacon from an ancient starforge before a warlord fleet arrives.',
      tags: ['Marvel Hollywood Movies', 'Space', 'Dual Audio', 'HD ESub'],
    },
    {
      id: 1021,
      title: 'Amritsar Express (2026) Punjabi Action Comedy Full HD ESub',
      shortTitle: 'AMRITSAR EXPRESS',
      year: '2026',
      categorySlug: 'punjabi-movies',
      categoryName: 'Punjabi Movies',
      color: '#2D7117',
      palette: ['#1a2e14', '#16a34a', '#fb923c'],
      genre: 'Action, Comedy, Family',
      duration: '2h 14min',
      releaseDate: '27 November 2026',
      language: 'Punjabi (ESub)',
      starcast: 'Diljit Bains, Nimrat Sidhu, Binnu Grewal',
      size: '390MB / 1.0GB / 2.1GB',
      description: 'A cheerful wedding band accidentally gets entangled in a vintage car heist on the highway to Amritsar.',
      tags: ['Punjabi Movies', 'Comedy', 'Full HD', '2026'],
    },
    {
      id: 1022,
      title: 'Clockwork Harbor (2024) (Hindi + English) IMDb Top Mystery Thriller BluRay HD',
      shortTitle: 'CLOCKWORK HARBOR',
      year: '2024',
      categorySlug: 'imdb-top-movies',
      categoryName: 'imdb Top Movies',
      color: '#8A6500',
      palette: ['#1e1b18', '#713f12', '#cbd5e1'],
      genre: 'Mystery, Thriller, Drama',
      duration: '2h 11min',
      releaseDate: '12 November 2024',
      language: 'Hindi + English (Dual Audio)',
      starcast: 'Julian Vance, Claire Foster, Martin Bell',
      size: '380MB / 980MB / 2.2GB',
      description: 'A lighthouse archivist pieces together a 40-year-old maritime disappearance through a box of coded telegraph tapes.',
      tags: ['imdb Top Movies', 'Mystery', 'BluRay HD'],
    },
    {
      id: 1023,
      title: 'Vajra Warrior (2026) (Hindi + Tamil) HQ UnCut Dubbed Action Movie HD',
      shortTitle: 'VAJRA WARRIOR',
      year: '2026',
      categorySlug: 'hq-dubbed-movies-uncut',
      categoryName: 'HQ Dubbed Movies (UnCut)',
      color: '#8A6500',
      palette: ['#2b1708', '#b45309', '#fef08a'],
      genre: 'Action, Thriller',
      duration: '2h 22min',
      releaseDate: '18 November 2026',
      language: 'Hindi HQ + Tamil (UnCut)',
      starcast: 'Surya Prakash, Divya Natarajan, Vivek Raj',
      size: '420MB / 1.1GB / 2.4GB',
      description: 'An ex-commando turned martial arts teacher defends a coastal town against a ruthless smuggling cartel.',
      tags: ['HQ Dubbed Movies (UnCut)', 'Tamil Dubbed', 'Action'],
    },
    {
      id: 1024,
      title: 'Desert Outlaw (2026) HQ Hindi Dubbed Action Thriller [With Ads] HD',
      shortTitle: 'DESERT OUTLAW',
      year: '2026',
      categorySlug: 'hq-hindi-dub-movie-ads',
      categoryName: 'HQ Hindi Dub Movie [With ads]',
      color: '#C40000',
      palette: ['#331409', '#c2410c', '#fed7aa'],
      genre: 'Action, Western, Thriller',
      duration: '1h 55min',
      releaseDate: '30 November 2026',
      language: 'Hindi (HQ Dub)',
      starcast: 'Cole Dawson, Elena Cruz, Jack Monroe',
      size: '360MB / 890MB / 1.85GB',
      description: 'A lone convoy mechanic crosses a lawless salt flat to recover a stolen medical supply truck.',
      tags: ['HQ Hindi Dub Movie [With ads]', 'Action', 'Thriller'],
    },
    {
      id: 1025,
      title: 'Mumbai Nocturne S01 (2026) Hindi Crime Drama Web Series HD ESub {All 8 Episodes}',
      shortTitle: 'MUMBAI NOCTURNE',
      year: '2026',
      categorySlug: 'web-series',
      categoryName: 'Web Series',
      color: '#2D7117',
      palette: ['#0f172a', '#1e40af', '#fbbf24'],
      genre: 'Crime, Noir, Drama',
      duration: '8 Episodes (42min each)',
      releaseDate: '14 October 2026',
      language: 'Hindi',
      starcast: 'Rajeev Khanna, Aditi Kulkarni, Manoj Bajpai Jr.',
      size: '1.3GB / 2.9GB / 5.8GB',
      description: 'An investigative radio host uncovers a network of shell companies operating behind Mumbai late-night jazz clubs.',
      tags: ['Web Series', 'Hindi Web Series', 'Noir', 'HD ESub'],
    },
    {
      id: 1026,
      title: 'Pixel Paws Academy (2026) (Hindi + English) Dual Audio Animation Movie HD ESub',
      shortTitle: 'PIXEL PAWS',
      year: '2026',
      categorySlug: 'animation-movies',
      categoryName: 'Animation Movies',
      color: '#006F43',
      palette: ['#064e3b', '#10b981', '#fef08a'],
      genre: 'Animation, Comedy, Kids',
      duration: '1h 32min',
      releaseDate: '22 November 2026',
      language: 'Hindi + English (Dual Audio)',
      starcast: 'Voice Cast: Oliver Grant, Mia Chen, Samira Patel',
      size: '295MB / 780MB / 1.6GB',
      description: 'A team of clever shelter pets builds a cardboard arcade to save their neighborhood robotics club.',
      tags: ['Animation Movies', 'Kids', 'Comedy', 'Dual Audio'],
    },
    {
      id: 1027,
      title: 'Phantom Orbit (2026) (Hindi + English) Dual Audio Hollywood Sci-Fi Movie HD ESub',
      shortTitle: 'PHANTOM ORBIT',
      year: '2026',
      categorySlug: 'hollywood-hindi-movies',
      categoryName: 'Hollywood Hindi Movies',
      color: '#B000B0',
      palette: ['#0f172a', '#4c1d95', '#f472b6'],
      genre: 'Sci-Fi, Survival, Thriller',
      duration: '2h 02min',
      releaseDate: '06 December 2026',
      language: 'Hindi + English (Dual Audio)',
      starcast: 'Daniel Park, Rachel Greene, Thomas Reed',
      size: '405MB / 1.0GB / 2.2GB',
      description: 'After a solar flare disables lunar relay satellites, two engineers must manually align an orbital mirror before oxygen runs out.',
      tags: ['Hollywood Hindi Movies', 'Sci-Fi', 'Space Thriller'],
    },
    {
      id: 1028,
      title: 'Stormbreaker Protocol (2025) (Hindi + English) Dual Audio Marvel Style Action HD ESub',
      shortTitle: 'STORMBREAKER',
      year: '2025',
      categorySlug: 'marvel-hollywood-movies',
      categoryName: 'Marvel Hollywood Movies',
      color: '#C40000',
      palette: ['#1e1b4b', '#dc2626', '#60a5fa'],
      genre: 'Action, Superhero, Adventure',
      duration: '2h 20min',
      releaseDate: '19 July 2025',
      language: 'Hindi + English (Dual Audio)',
      starcast: 'Lucas Ford, Tessa Morgan, Owen Blake',
      size: '450MB / 1.2GB / 2.7GB',
      description: 'An atmospheric energy harness falls into rogue hands, forcing a rookie tech hero to team up with a veteran strategist.',
      tags: ['Marvel Hollywood Movies', 'Action', 'Dual Audio'],
    },
    {
      id: 1029,
      title: 'Spirit of Kyoto (2025) (Hindi + Japanese) Dual Audio Anime Drama HD ESub',
      shortTitle: 'SPIRIT OF KYOTO',
      year: '2025',
      categorySlug: 'japanese-anime',
      categoryName: 'Japanese Anime',
      color: '#B000B0',
      palette: ['#31102f', '#db2777', '#fde68a'],
      genre: 'Anime, Drama, Supernatural',
      duration: '1h 48min',
      releaseDate: '08 November 2025',
      language: 'Hindi + Japanese (Dual Audio)',
      starcast: 'Voice Cast: Sora Nakamura, Hana Ito, Kaito Fujimoto',
      size: '340MB / 880MB / 1.9GB',
      description: 'A high-school calligrapher discovers that her grandfather’s antique brush can paint doorways into forgotten Kyoto memories.',
      tags: ['Japanese Anime', 'Supernatural', 'Dual Audio', 'HD'],
    },
    {
      id: 1030,
      title: 'Chak De Patiala (2026) Punjabi Sports Drama Full HD ESub',
      shortTitle: 'CHAK DE PATIALA',
      year: '2026',
      categorySlug: 'punjabi-movies',
      categoryName: 'Punjabi Movies',
      color: '#2D7117',
      palette: ['#14532d', '#22c55e', '#fde047'],
      genre: 'Sports, Drama, Inspirational',
      duration: '2h 16min',
      releaseDate: '15 November 2026',
      language: 'Punjabi (ESub)',
      starcast: 'Jassie Dhillon, Sargun Brar, Yograj Virk',
      size: '410MB / 1.05GB / 2.2GB',
      description: 'A retired athletics coach returns to Patiala to train an underdog relay squad for the national games.',
      tags: ['Punjabi Movies', 'Sports Drama', '2026', 'HD'],
    },
    {
      id: 1031,
      title: 'The Last Cartographer (2023) (Hindi + English) IMDb Top Adventure Drama BluRay HD',
      shortTitle: 'LAST CARTOGRAPHER',
      year: '2023',
      categorySlug: 'imdb-top-movies',
      categoryName: 'imdb Top Movies',
      color: '#8A6500',
      palette: ['#292524', '#a16207', '#fef3c7'],
      genre: 'Adventure, Historical, Drama',
      duration: '2h 26min',
      releaseDate: '22 December 2023',
      language: 'Hindi + English (Dual Audio)',
      starcast: 'Henry Caldwell, Nora Lindqvist, Omar Farooq',
      size: '430MB / 1.15GB / 2.5GB',
      description: 'An expedition surveyor charts an unmapped Himalayan pass in 1922 while racing against the onset of winter.',
      tags: ['imdb Top Movies', 'Historical', 'BluRay', 'Dual Audio'],
    },
    {
      id: 1032,
      title: 'Agni Chakra (2026) (Hindi + Telugu) HQ UnCut Dubbed Thriller HD ESub',
      shortTitle: 'AGNI CHAKRA',
      year: '2026',
      categorySlug: 'hq-dubbed-movies-uncut',
      categoryName: 'HQ Dubbed Movies (UnCut)',
      color: '#8A6500',
      palette: ['#431407', '#ea580c', '#fde047'],
      genre: 'Thriller, Action, Mystery',
      duration: '2h 17min',
      releaseDate: '01 December 2026',
      language: 'Hindi HQ + Telugu (UnCut)',
      starcast: 'Nani Prasad, Keerthi Rao, Rao Ramesh Jr.',
      size: '415MB / 1.05GB / 2.2GB',
      description: 'An arson investigator links three warehouse fires across Hyderabad to a missing forensic witness.',
      tags: ['HQ Dubbed Movies (UnCut)', 'Telugu Dubbed', 'Thriller'],
    },
    {
      id: 1033,
      title: 'Velocity Nine (2026) HQ Hindi Dubbed Street Racing Movie [With Ads] HD',
      shortTitle: 'VELOCITY NINE',
      year: '2026',
      categorySlug: 'hq-hindi-dub-movie-ads',
      categoryName: 'HQ Hindi Dub Movie [With ads]',
      color: '#C40000',
      palette: ['#18181b', '#dc2626', '#facc15'],
      genre: 'Action, Racing, Thriller',
      duration: '1h 52min',
      releaseDate: '10 December 2026',
      language: 'Hindi (HQ Dub)',
      starcast: 'Devon Cruz, Katia Novak, Mateo Silva',
      size: '350MB / 880MB / 1.8GB',
      description: 'A night-shift tuning mechanic enters an underground desert endurance race to clear her family garage’s debt.',
      tags: ['HQ Hindi Dub Movie [With ads]', 'Racing', 'Action'],
    },
    {
      id: 1034,
      title: 'Rangrez Dil (2026) Bollywood Hindi Musical Romance HD ESub',
      shortTitle: 'RANGREZ DIL',
      year: '2026',
      categorySlug: 'bollywood-hindi-movies',
      categoryName: 'Bollywood Hindi Movies',
      color: '#0000CC',
      palette: ['#1e1b4b', '#3730a3', '#f472b6'],
      genre: 'Romance, Musical, Drama',
      duration: '2h 15min',
      releaseDate: '02 October 2026',
      language: 'Hindi',
      starcast: 'Ishaan Kapoor, Mehak Sharma, Farhan Qureshi',
      size: '390MB / 1.0GB / 2.1GB',
      description: 'Two classical musicians from rival gharanas collaborate anonymously on a film score in Jaipur.',
      tags: ['Bollywood Hindi Movies', 'Musical', 'Romance', '2026'],
    },
    {
      id: 1035,
      title: 'Marudham King (2026) (Hindi + Tamil) Dual Audio UnCut South Action Movie HD ESub',
      shortTitle: 'MARUDHAM KING',
      year: '2026',
      categorySlug: 'south-hindi-dubbed-movie',
      categoryName: 'South Hindi Dubbed Movie',
      color: '#06691F',
      palette: ['#14532d', '#047857', '#fbbf24'],
      genre: 'Action, Drama',
      duration: '2h 29min',
      releaseDate: '25 November 2026',
      language: 'Hindi + Tamil (Dual Audio)',
      starcast: 'Karthi Subramanian, Nithya Menon Jr., Samuthira Raj',
      size: '445MB / 1.18GB / 2.5GB',
      description: 'A temple town goldsmith uncovers a heritage artifact smuggling ring and fights to return the relics before the festival.',
      tags: ['South Hindi Dubbed Movie', 'Tamil Dubbed', 'UnCut', 'HD'],
    },
    {
      id: 1036,
      title: 'Himalaya Rescue Squad S01 (2026) Hindi Survival Web Series HD ESub {All 6 Episodes}',
      shortTitle: 'HIMALAYA RESCUE S01',
      year: '2026',
      categorySlug: 'web-series',
      categoryName: 'Web Series',
      color: '#2D7117',
      palette: ['#0f2922', '#0d9488', '#e2e8f0'],
      genre: 'Adventure, Survival, Drama',
      duration: '6 Episodes (48min each)',
      releaseDate: '12 December 2026',
      language: 'Hindi',
      starcast: 'Randeep Negi, Pallavi Joshi Jr., Kabir Rawat',
      size: '1.2GB / 2.7GB / 5.5GB',
      description: 'High-altitude mountaineering paramedics face extreme avalanches and rescue missions across Uttarakhand.',
      tags: ['Web Series', 'Survival', 'Hindi HD', '2026'],
    },
  ];

  // Static page content for footer links (every footer link works)
  const STATIC_PAGES = {
    privacy: {
      title: 'Privacy Policy',
      heading: 'Privacy Policy - FilmyFly',
      paragraphs: [
        'This FilmyFly catalog application runs as a static client-side site. We do not collect, sell, or share personal identifying data with third-party advertisers.',
        'Search queries, dismissed notice banners, and movie requests submitted via the Request page are stored strictly inside your own browser (sessionStorage / localStorage) and are never transmitted to an external server.',
        'You can clear your saved preferences or submitted movie requests at any time by clearing site data in your browser settings.',
      ],
    },
    about: {
      title: 'About Us',
      heading: 'About FilmyFly',
      paragraphs: [
        'FilmyFly is a lightweight, mobile-first entertainment catalog organized into 12 browsing categories including Bollywood Hindi Movies, South Hindi Dubbed Movie, Hollywood Hindi Movies, Web Series, Animation Movies, Japanese Anime, Punjabi Movies, and IMDb Top Movies.',
        'Every listing provides structured File Info metadata (Name, Genre, Duration, Release Date, Language, Starcast, Size, and Description), preview frames, category breadcrumbs, and related recommendations.',
        'Use the top search bar or Select Category directory to filter titles by language, resolution label, actor, or genre.',
      ],
    },
    dmca: {
      title: 'DMCA',
      heading: 'DMCA & Copyright Policy',
      paragraphs: [
        'This website is a static catalog interface and does not host, store, or distribute copyrighted video files, torrents, or media streams on its servers.',
        'All entries in this demo catalog are original placeholder metadata records created for layout and navigation functionality.',
        'If you believe any content displayed on a deployment of this template infringes copyright, please contact the site administrator via the Contact Us page with the exact URL and proof of ownership for prompt removal.',
      ],
    },
    disclaimer: {
      title: 'Disclaimer',
      heading: 'Disclaimer',
      paragraphs: [
        'FilmyFly functions strictly as an informational entertainment catalog interface. No copyrighted films, episodes, or external piracy file-hosting links are hosted or linked here.',
        'Users are responsible for complying with applicable copyright laws in their region and are encouraged to support official streaming platforms and creators.',
      ],
    },
    telegram: {
      title: 'Join Our Telegram',
      heading: 'FilmyFly Telegram Updates Channel',
      paragraphs: [
        'Stay notified about new catalog additions, category updates, and site announcements.',
        'Configure your community channel link in data.js when deploying your own instance. No third-party redirect is hardcoded in this build.',
      ],
    },
    contact: {
      title: 'Contact Us',
      heading: 'Contact Us',
      hasContactForm: true,
      paragraphs: [
        'Have a question, broken-link report, or feedback about the catalog? Send a message using the form below.',
      ],
    },
  };

  const SEO_TAGS = [
    'FilmyFly', 'FilmyFly 2026', 'Filmy4wap', 'Filmywap', 'South Hindi Dubbed',
    'Bollywood Hindi Movies', 'Hollywood Hindi Movies', 'Web Series',
    'Animation Movies', 'Japanese Anime', 'Punjabi Movies', 'Dual Audio',
    '480p', '720p', '1080p', 'HEVC', 'ESub', 'UnCut',
  ];

  /**
   * Generates a crisp, self-contained SVG data URI poster for each catalog item
   * so thumbnails and detail posters never break offline or on GitHub Pages.
   */
  function makePosterDataUri(movie, width, height) {
    const [c1, c2, accent] = movie.palette || ['#1a1f2c', '#2b4c7e', '#ffdd95'];
    const safeTitle = String(movie.shortTitle || movie.title).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const words = safeTitle.split(/\s+/);
    let line1 = safeTitle;
    let line2 = '';
    if (words.length >= 2) {
      const mid = Math.ceil(words.length / 2);
      line1 = words.slice(0, mid).join(' ');
      line2 = words.slice(mid).join(' ');
    }
    const isLarge = width >= 200;
    const titleSize = isLarge ? 24 : 9;
    const subSize = isLarge ? 13 : 6;
    const badgeSize = isLarge ? 12 : 6;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="55%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c1}"/>
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="35%" r="55%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="${c1}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#g)"/>
      <rect width="${width}" height="${height}" fill="url(#glow)"/>
      <rect x="${Math.round(width * 0.06)}" y="${Math.round(height * 0.05)}" width="${Math.round(width * 0.88)}" height="${Math.round(height * 0.9)}" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="${isLarge ? 2 : 1}" rx="${isLarge ? 8 : 2}"/>
      <rect x="${Math.round(width * 0.1)}" y="${Math.round(height * 0.1)}" width="${Math.round(width * 0.42)}" height="${Math.round(height * 0.09)}" rx="${isLarge ? 4 : 2}" fill="${accent}"/>
      <text x="${Math.round(width * 0.31)}" y="${Math.round(height * 0.162)}" text-anchor="middle" font-family="Verdana,Arial,sans-serif" font-size="${badgeSize}" font-weight="bold" fill="#111">${movie.year} HD</text>
      <text x="50%" y="${line2 ? '56%' : '60%'}" text-anchor="middle" font-family="Verdana,Arial,sans-serif" font-size="${titleSize}" font-weight="bold" fill="#ffffff">${line1}</text>
      ${line2 ? `<text x="50%" y="66%" text-anchor="middle" font-family="Verdana,Arial,sans-serif" font-size="${titleSize}" font-weight="bold" fill="${accent}">${line2}</text>` : ''}
      <rect x="0" y="${Math.round(height * 0.82)}" width="${width}" height="${Math.round(height * 0.18)}" fill="#000000" fill-opacity="0.58"/>
      <text x="50%" y="${Math.round(height * 0.93)}" text-anchor="middle" font-family="Verdana,Arial,sans-serif" font-size="${subSize}" font-weight="bold" fill="#ffdd95">FilmyFly • ESub</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  /**
   * Generates a 4-frame cinema preview strip SVG data URI for the detail page Screenshot section.
   */
  function makeScreenshotStripDataUri(movie) {
    const [c1, c2, accent] = movie.palette || ['#1a1f2c', '#2b4c7e', '#ffdd95'];
    const safeTitle = String(movie.shortTitle || movie.title).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const frames = [
      { x: 12, y: 12, label: '00:18:42 • 1080p' },
      { x: 386, y: 12, label: '00:47:15 • 1080p' },
      { x: 12, y: 222, label: '01:21:09 • 1080p' },
      { x: 386, y: 222, label: '01:54:33 • 1080p' },
    ];
    const rects = frames.map((f, idx) => `
      <g transform="translate(${f.x},${f.y})">
        <rect width="362" height="198" rx="4" fill="${idx % 2 === 0 ? c1 : c2}" stroke="${accent}" stroke-opacity="0.45"/>
        <circle cx="${90 + idx * 55}" cy="${75 + (idx % 2) * 35}" r="65" fill="${accent}" fill-opacity="0.18"/>
        <rect x="0" y="164" width="362" height="34" fill="#000" fill-opacity="0.65"/>
        <text x="14" y="185" font-family="Verdana,Arial,sans-serif" font-size="13" font-weight="bold" fill="#ffffff">${safeTitle} — Scene ${idx + 1}</text>
        <text x="348" y="185" text-anchor="end" font-family="Verdana,Arial,sans-serif" font-size="11" fill="${accent}">${f.label}</text>
      </g>
    `).join('');

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="432" viewBox="0 0 760 432">
      <rect width="760" height="432" fill="#101318"/>
      ${rects}
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  const STORAGE_KEY = 'ff_admin_catalog_v1';
  let activeMovies = MOVIES.map((m) => ({ ...m, links: { ...(m.links || {}) } }));

  function validateHttpUrl(raw) {
    if (!raw || typeof raw !== 'string') return '';
    const trimmed = raw.trim();
    if (!trimmed) return '';
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.href;
      }
    } catch {
      return '';
    }
    return '';
  }

  function normalizeMovie(raw, fallbackId) {
    const cat = CATEGORIES.find((c) => c.slug === raw.categorySlug) || CATEGORIES[1];
    const links = raw.links && typeof raw.links === 'object' ? raw.links : {};
    return {
      id: Number.isFinite(Number(raw.id)) ? Number(raw.id) : fallbackId,
      trending: Boolean(raw.trending),
      title: String(raw.title || 'Untitled Movie').trim(),
      shortTitle: String(raw.shortTitle || raw.title || 'UNTITLED').trim().toUpperCase().slice(0, 32),
      year: String(raw.year || '2026').trim(),
      categorySlug: cat.aliasOf || cat.slug,
      categoryName: String(raw.categoryName || cat.name).trim(),
      color: String(raw.color || cat.color || '#006699').trim(),
      palette: Array.isArray(raw.palette) && raw.palette.length === 3 ? raw.palette : ['#182032', '#264673', '#ffdd95'],
      genre: String(raw.genre || 'Drama').trim(),
      duration: String(raw.duration || '2h 00min').trim(),
      releaseDate: String(raw.releaseDate || '2026').trim(),
      language: String(raw.language || 'Hindi').trim(),
      starcast: String(raw.starcast || 'TBA').trim(),
      size: String(raw.size || '400MB / 1.0GB / 2.2GB').trim(),
      description: String(raw.description || '').trim(),
      posterUrl: validateHttpUrl(raw.posterUrl || ''),
      screenshotUrl: validateHttpUrl(raw.screenshotUrl || ''),
      links: {
        '480p': validateHttpUrl(links['480p'] || ''),
        '720p': validateHttpUrl(links['720p'] || ''),
        '1080p': validateHttpUrl(links['1080p'] || ''),
        '2160p': validateHttpUrl(links['2160p'] || ''),
      },
      tags: Array.isArray(raw.tags)
        ? raw.tags.map((t) => String(t).trim()).filter(Boolean)
        : String(raw.tags || '').split(',').map((t) => t.trim()).filter(Boolean),
    };
  }

  function loadFromLocalStorage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return null;
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed) || !parsed.length) return null;
      return parsed.map((item, idx) => normalizeMovie(item, 2000 + idx));
    } catch {
      return null;
    }
  }

  async function initCatalog() {
    const localDraft = loadFromLocalStorage();
    if (localDraft) {
      activeMovies = localDraft;
      return activeMovies;
    }
    try {
      const res = await fetch('./catalog.json', { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        const list = Array.isArray(json) ? json : (Array.isArray(json.movies) ? json.movies : null);
        if (list && list.length) {
          activeMovies = list.map((item, idx) => normalizeMovie(item, 2000 + idx));
          return activeMovies;
        }
      }
    } catch {
      // catalog.json is optional; fall back to built-in defaults.
    }
    activeMovies = MOVIES.map((m) => normalizeMovie(m, m.id));
    return activeMovies;
  }

  function getMovies() {
    return activeMovies;
  }

  function saveMovies(list) {
    const normalized = list.map((item, idx) => normalizeMovie(item, 2000 + idx));
    activeMovies = normalized;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    return activeMovies;
  }

  function resetMovies() {
    localStorage.removeItem(STORAGE_KEY);
    activeMovies = MOVIES.map((m) => normalizeMovie(m, m.id));
    return activeMovies;
  }

  function getNextId() {
    const maxId = activeMovies.reduce((max, m) => Math.max(max, Number(m.id) || 0), 1000);
    return maxId + 1;
  }

  return {
    SITE_CONFIG,
    CATEGORIES,
    MOVIES,
    STATIC_PAGES,
    SEO_TAGS,
    STORAGE_KEY,
    validateHttpUrl,
    normalizeMovie,
    initCatalog,
    getMovies,
    saveMovies,
    resetMovies,
    getNextId,
    makePosterDataUri,
    makeScreenshotStripDataUri,
  };
})();
