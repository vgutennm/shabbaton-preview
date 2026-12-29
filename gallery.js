const photographs = [
  ['community.jpg', 'Families, young people and musicians celebrating together at past Shabbatons.'],
  ['shabbat-table.jpg', 'Children, families and friends gathered for Shabbat meals and activities.'],
  ['weekend.jpg', 'Guests learning, making music and celebrating at the Shabbaton.']
];
const photo = document.getElementById('event-photo');
let current = 0;
function showPhoto(step) {
  current = (current + step + photographs.length) % photographs.length;
  const [file, description] = photographs[current];
  photo.src = '/' + file;
  photo.alt = description;
}
document.getElementById('previous').addEventListener('click', () => showPhoto(-1));
document.getElementById('next').addEventListener('click', () => showPhoto(1));
document.querySelector('.gallery-controls').hidden = false;
