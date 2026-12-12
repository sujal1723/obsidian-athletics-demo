// CENTRAL CONFIG: edit this file to rebrand the site for another gym.
// All names, prices, coaches and testimonials below are DEMONSTRATION content.
const gymConfig = {
  name: 'OBSIDIAN ATHLETICS',
  short: 'OBSIDIAN',
  tagline: 'The future of human performance.',
  city: 'Bhopal',
  address: '[Address placeholder], Bhopal, Madhya Pradesh',
  phone: '+91 00000 00000',
  email: 'hello@example.com',
  hours: [['Monday to Saturday', '05:00 to 22:00'], ['Sunday', '07:00 to 19:00']],
  social: [['Instagram', 'https://instagram.com/'], ['YouTube', 'https://youtube.com/'], ['X', 'https://x.com/']],
  colors: { bg: '#0A1424', deep: '#14243A', slate: '#172337', gold: '#C9A66B', bronze: '#B28B57', sand: '#D8C9B5', ivory: '#F5F0E7', text: '#F3F0E9', muted: '#A6AFBB' },
  nav: [['/', 'Home'], ['/about', 'About'], ['/programs', 'Training'], ['/facilities', 'Facilities'], ['/coaches', 'Coaches'], ['/membership', 'Membership'], ['/results', 'Results'], ['/schedule', 'Schedule'], ['/contact', 'Contact']],
  // Image keys map to files in /public/assets. See assets-manifest.json. Missing files show a labelled placeholder.
  images: {
    hero: '/assets/hero-gym-interior.jpg', story: '/assets/story-architecture.jpg', equipment: '/assets/equipment-detail.jpg', cta: '/assets/cta-banner.jpg',
    strength: '/assets/strength-conditioning.jpg', personal: '/assets/personal-training.jpg', functional: '/assets/functional-fitness.jpg', hypertrophy: '/assets/hypertrophy.jpg',
    athletic: '/assets/athletic-performance.jpg', weight: '/assets/weight-management.jpg', group: '/assets/group-training.jpg', mobility: '/assets/mobility-recovery.jpg',
    zoneStrength: '/assets/zone-strength-floor.jpg', zoneCardio: '/assets/zone-cardio.jpg', zoneFunctional: '/assets/zone-functional.jpg', zonePT: '/assets/zone-pt-studio.jpg',
    zoneRecovery: '/assets/zone-recovery.jpg', zoneGroup: '/assets/zone-group-studio.jpg', zoneLockers: '/assets/zone-lockers.jpg',
    coachA: '/assets/coach-a.jpg', coachB: '/assets/coach-b.jpg', coachC: '/assets/coach-c.jpg',
    journey1: '/assets/journey-1.jpg', journey2: '/assets/journey-2.jpg', journey3: '/assets/journey-3.jpg'
  },
  stages: [
    ['The entrance', 'Obsidian Athletics', 'Stone, glass and bronze. Step inside.'],
    ['The corridor', 'Light, drawn out', 'A passage built for focus.'],
    ['The strength floor', 'Strength, engineered', 'Racks, plates and platforms in one room.'],
    ['The performance zone', 'Move like an athlete', 'Cables, turf and open space.'],
    ['Arrive', 'TRAIN BEYOND ORDINARY.', 'Precision training. Exceptional facilities. A stronger standard of performance.']
  ],
  stats: [[12, 'Coaches (demo)'], [2400, 'Square metres (demo)'], [7, 'Training zones']],
  values: [['Precision', 'Every session has a purpose.'], ['Discipline', 'Consistency over intensity.'], ['Craft', 'Details are part of the training.']],
  plans: [
    { name: 'Essential', monthly: 1999, features: ['Gym access', 'Standard equipment', 'Basic orientation'], group: false, pt: false },
    { name: 'Performance', monthly: 3499, features: ['Full gym access', 'Fitness assessment', 'Group training', 'Trainer guidance'], group: true, pt: false },
    { name: 'Elite', monthly: 5999, features: ['Premium gym access', 'Personal training sessions', 'Personal assessment', 'Priority booking', 'Recovery guidance'], group: true, pt: true }
  ],
  quarterlyFactor: 2.7, // quarterly price = monthly x 2.7
  faq: [['Can I pause my membership?', 'Demo answer. Edit in gymConfig.js.'], ['Is there a joining fee?', 'Demo answer.'], ['Can I try a session first?', 'Yes. Use the free trial form on the contact page.']],
  programs: [
    { id: 'strength', name: 'Strength & Conditioning', intro: 'Barbell-based strength blocks with conditioning built in.', benefits: ['Maximal strength', 'Joint resilience', 'Work capacity'], audience: 'Lifters and beginners ready to learn', intensity: 'High' },
    { id: 'personal', name: 'Personal Training', intro: 'One-to-one programmes written around you.', benefits: ['Custom plan', 'Technique coaching', 'Accountability'], audience: 'Anyone wanting focused coaching', intensity: 'Custom' },
    { id: 'functional', name: 'Functional Fitness', intro: 'Carries, pulls and movement quality for everyday strength.', benefits: ['Movement quality', 'Core strength', 'Capacity'], audience: 'All-round movers', intensity: 'Medium to high' },
    { id: 'hypertrophy', name: 'Hypertrophy Training', intro: 'Volume-led muscle building with clear progression.', benefits: ['Muscle size', 'Structured volume', 'Progress tracking'], audience: 'Members focused on physique', intensity: 'High' },
    { id: 'athletic', name: 'Athletic Performance', intro: 'Power, speed and agility for competitive athletes.', benefits: ['Power', 'Speed', 'Agility'], audience: 'Athletes and field-sport players', intensity: 'Very high' },
    { id: 'weight', name: 'Weight Management', intro: 'Sustainable training and habits, without extremes.', benefits: ['Consistency', 'Body composition', 'Confidence'], audience: 'Beginners and returning members', intensity: 'Medium' },
    { id: 'group', name: 'Group Training', intro: 'Coached classes with a shared energy.', benefits: ['Community', 'Conditioning', 'Variety'], audience: 'People who train better together', intensity: 'Medium to high' },
    { id: 'mobility', name: 'Mobility & Recovery', intro: 'Mobility and recovery work to keep training sustainable.', benefits: ['Range of motion', 'Recovery', 'Longevity'], audience: 'Everyone', intensity: 'Low' }
  ],
  coaches: [
    { id: 'a', name: 'Coach A', role: 'Strength and conditioning', experience: '[Experience placeholder]', bio: 'Demo biography. Replace with the real coach profile.', philosophy: 'Demo philosophy: build the base, then build on it.', img: 'coachA' },
    { id: 'b', name: 'Coach B', role: 'Functional fitness', experience: '[Experience placeholder]', bio: 'Demo biography. Replace with the real coach profile.', philosophy: 'Demo philosophy: move well, then move heavy.', img: 'coachB' },
    { id: 'c', name: 'Coach C', role: 'Mobility and recovery', experience: '[Experience placeholder]', bio: 'Demo biography. Replace with the real coach profile.', philosophy: 'Demo philosophy: recovery is training.', img: 'coachC' }
  ],
  zones: [
    { name: 'Strength floor', text: 'Racks, platforms and plates.', img: 'zoneStrength' }, { name: 'Cardio zone', text: 'Machines in a quiet row.', img: 'zoneCardio' },
    { name: 'Functional zone', text: 'Open turf and rigs.', img: 'zoneFunctional' }, { name: 'Personal training studio', text: 'A private coaching space.', img: 'zonePT' },
    { name: 'Recovery zone', text: 'Stretch and cool down.', img: 'zoneRecovery' }, { name: 'Group training studio', text: 'Coached classes.', img: 'zoneGroup' },
    { name: 'Locker rooms', text: 'Changing areas and showers.', img: 'zoneLockers' }
  ],
  schedule: {
    Mon: [['06:00', 'Strength Base', 'Coach A', 'Strength', '60 min'], ['18:30', 'Functional Flow', 'Coach B', 'Functional', '45 min']],
    Tue: [['07:00', 'Mobility Reset', 'Coach C', 'Recovery', '45 min'], ['19:00', 'Hypertrophy', 'Coach A', 'Hypertrophy', '60 min']],
    Wed: [['06:00', 'Conditioning', 'Coach B', 'Conditioning', '45 min'], ['18:30', 'Group Circuit', 'Coach B', 'Group', '50 min']],
    Thu: [['07:00', 'Strength Base', 'Coach A', 'Strength', '60 min']],
    Fri: [['18:00', 'Athletic Power', 'Coach A', 'Performance', '60 min']],
    Sat: [['09:00', 'Group Circuit', 'Coach B', 'Group', '50 min'], ['11:00', 'Mobility Reset', 'Coach C', 'Recovery', '45 min']],
    Sun: [['09:00', 'Open Recovery', 'Coach C', 'Recovery', '45 min']]
  },
  journeys: [
    { title: 'Twelve-week strength journey', text: 'Demo story. Replace with a consented member result.', img: 'journey1' },
    { title: 'Returning to training', text: 'Demo story. Replace with a consented member result.', img: 'journey2' },
    { title: 'A first pull-up', text: 'Demo story. Replace with a consented member result.', img: 'journey3' }
  ],
  testimonials: ['Demo testimonial one. Replace with a real, consented quote.', 'Demo testimonial two.', 'Demo testimonial three.']
}
export default gymConfig
