const siteName = 'My Agency';
let visitorCount = 0;

visitorCount++;
visitorCount++;
visitorCount++;

console.log(`${siteName} has ${visitorCount} visitors`);

const getArea = (w, h) => w * h;

console.log(getArea(10, 5)); 

const formatPrice = (amount, currency = '₹') = `${currency}${amount.toFixed(2)}`;

console.log(formatPrice(1499));

const createCard = (title, excerpt) => {
  return `
        <article class="post-card">
            <h2>${title}</h2>
            <p>${excerpt}</p>
        </article>
    `;
};

console.log(
  createCard(
    'WordPress Development',
    'Learn how to build custom WordPress websites.',
  ),
);

const makeUser = (name, role = 'subscriber') => ({
  name,
  role,
  active: true,
});

console.log(makeUser('Maulik'));
console.log(makeUser('Anjali', 'admin'));

const getGreeting = (hour) => {
  if (hour < 12) {
    return 'Good morning';
  } else if (hour < 17) {
    return 'Good afternoon';
  } else {
    return 'Good evening';
  }
};

console.log(getGreeting(9));
console.log(getGreeting(14));
console.log(getGreeting(19));


const nums = [1, 2];

// Prediction:
// nums.push(3) will work because const prevents reassignment,
// but it does not prevent modifying the array.
// nums = [4] will throw a TypeError because reassignment is not allowed.

nums.push(3);

console.log(nums); // [1, 2, 3]