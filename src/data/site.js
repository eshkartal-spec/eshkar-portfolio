// Personal details used across the site (carried over from v1).
export const site = {
  name: 'Eshkar Karish',
  role: 'Industrial designer',
  tagline: 'Designing meaningful solutions for everyday life.',
  intro: 'I design physical products, from user need to functional prototype.',
  // The full-screen photo section at the top of the Home page. Hidden for now: the
  // page opens straight on the project library. Set to true to bring it back.
  showHero: false,
  // Full-screen photo at the top of the Home page. To change it, replace
  // originals/hero/hero.jpg and run `npm run images`.
  // position: which part stays in view when the photo is cropped (0–1, left→right, top→bottom)
  hero: { src: '/images/hero/hero.webp', alt: 'Eshkar Karish', position: [0.5, 0.2] },
  about: {
    // "Hi! I'm Eshkar."
    // The space before the name doesn't break, so "I'm Eshkar." stays on one line.
    titleBefore: 'Hi! I’m ',
    titleName: 'Eshkar',
    titleAfter: '.',
    paragraphs: [
      'I’m a fourth-year Industrial Design student passionate about creating products that combine functionality, aesthetics, and meaningful user experiences.',
      'My work focuses on user-centered design, ergonomics, research, 3D modeling, prototyping, and manufacturing. I enjoy turning complex challenges into intuitive, purposeful solutions that improve everyday life.',
    ],
    // (her portrait beside the words: shown 3:4, cut from the middle of the photo)
    photo: { src: '/images/about/hrt-290-png-best.webp', alt: 'Eshkar Karish' },
  },
  // "Skills & tools" in the About section, grouped
  skills: [
    {
      group: 'Design & research',
      items: [
        'Industrial Design', 'Product Design', 'Product Development', 'Human-Centered Design',
        'User Research', 'Concept Development', 'Sketching & Ideation',
      ],
    },
    {
      group: 'Making',
      items: ['Prototyping', 'Model Making', '3D Printing'],
    },
    {
      group: 'Software',
      items: ['CAD', 'SolidWorks', '3D Modeling', 'KeyShot', 'Rendering', 'Adobe Creative Suite'],
    },
  ],
  contact: {
    email: 'eshkartal@gmail.com',
    phone: '+972-58-594-0094',
    instagram: 'https://www.instagram.com/eshkarkarish/',
  },
  // Still hosted on her old Wix site; worth moving into /public before Wix goes away
  resume:
    'https://d18cb1d5-aac7-40f3-8e01-db90374d859c.filesusr.com/ugd/d8324e_3c8bdcd5126749c1b4356e390d10cc8c.pdf',
}
