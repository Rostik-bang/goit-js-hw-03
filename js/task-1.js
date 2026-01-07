function slugify(title) {
  const upper = title.toLowerCase();
  const total = upper.split(' ');
  const word = total.join('-');
  return word;
}

console.log(slugify('Arrays for beginners'));
