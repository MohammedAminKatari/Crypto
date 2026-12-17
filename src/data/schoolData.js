export const departments = [
  { icon: '⌘', name: 'Information Technology', detail: 'Build the systems shaping tomorrow.' },
  { icon: '⚙', name: 'Engineering & Technology', detail: 'Design practical solutions for a changing world.' },
  { icon: '▥', name: 'Business & Management', detail: 'Lead with insight, purpose and innovation.' },
  { icon: '⚗', name: 'Applied Sciences', detail: 'Turn discovery into meaningful impact.' },
  { icon: '▤', name: 'Education & Humanities', detail: 'Empower people and communities through learning.' },
  { icon: '✚', name: 'Health Sciences', detail: 'Improve lives through care and research.' },
]

export const programmes = [
  { name: 'BSc. Information Technology', department: 'Information Technology', level: 'Undergraduate', duration: '4 years', mode: 'Full time' },
  { name: 'BSc. Computer Science', department: 'Information Technology', level: 'Undergraduate', duration: '4 years', mode: 'Full time' },
  { name: 'BEng. Electrical Engineering', department: 'Engineering & Technology', level: 'Undergraduate', duration: '5 years', mode: 'Full time' },
  { name: 'BSc. Business Administration', department: 'Business & Management', level: 'Undergraduate', duration: '4 years', mode: 'Full time' },
  { name: 'Diploma in Applied Sciences', department: 'Applied Sciences', level: 'Diploma', duration: '2 years', mode: 'Full time' },
  { name: 'BEd. Education', department: 'Education & Humanities', level: 'Undergraduate', duration: '4 years', mode: 'Full time' },
]

export const news = [
  { date: 'Apr 25, 2026', title: 'Welcome to TATU', text: 'A new chapter of excellence begins as our community welcomes the next generation of innovators.', image: 'photo-1562774053-701939374585' },
  { date: 'Apr 20, 2026', title: 'Academic Calendar 2026', text: 'Plan your academic journey with the newly released university calendar and key semester dates.', image: 'photo-1523050854058-8df90110c9f1' },
  { date: 'Apr 15, 2026', title: 'Research Innovation Hub', text: 'Driving solutions for a better future through collaborative research and student ideas.', image: 'photo-1568667256549-094345857637' },
]

export const events = [
  { month: 'JUN', day: '12', name: 'TATU Career Fair', detail: 'Connect with top employers at our annual career fair.', image: 'photo-1521737711867-e3b97375f902' },
  { month: 'JUN', day: '20', name: 'Innovation Week', detail: 'Showcasing student ideas and research.', image: 'photo-1531482615713-2afd69097998' },
  { month: 'JUL', day: '04', name: 'Open Campus Day', detail: 'Meet our community and explore campus.', image: 'photo-1523580494863-6f3031224c94' },
]

export const photos = [
  { image: 'photo-1562774053-701939374585', label: 'Our campus' },
  { image: 'photo-1523050854058-8df90110c9f1', label: 'Graduation day' },
  { image: 'photo-1523240795612-9a054b0db644', label: 'Student life' },
  { image: 'photo-1568667256549-094345857637', label: 'Learning spaces' },
]

export const imageUrl = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
