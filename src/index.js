const addArrow = (a, b) => {
  return a + b;
};

// console.log(addArrow(50, 50));

const addShort = (a, b) => a + b;
// console.log(addShort(50, 50));

const greet = (myname = 'maulik') => `Hello ${myname}`;

// console.log(greet('mak'));

const makepost = (title, status = 'hold') => ({ title, status });
// console.log(makepost('new learning', 'new status'));

const siteName = 'mak learnign course';

let visitorCount = 0;

visitorCount = 1 * 3;

console.log(`${siteName} has ${visitorCount} visitors today`);

const getArea = (w, h) => w * h;

console.log(`area is ${getArea(10, 20)}`);

const formatPrice = (amount, currency = '₹') =>
  `${currency}${amount.toFixed(2)}`;

console.log(formatPrice(15461.515555));

const createCard = (title, excerpt) => {
  return `<article class="card">
    <h2>${title}</h2>
    <p>${excerpt}</p>
  </article>`;
};

console.log(
  createCard(
    'this is post title',
    'this is descro[tion of title that is display after title',
  ),
);

const makeUser = (myname, role = 'subscriber') => ({
  myname,
  role,
  active: true,
});

console.log(makeUser('maulik'));

const getGreeting = (hour) => {
  if (hour < 12) {
    return 'Good Morning';
  } else if (hour > 12 && hour < 17) {
    return 'Good afternoon';
  } else {
    return 'Good Evening';
  }
};

console.log(getGreeting(15));

const nums = [1, 2];
nums.push(3);

console.log(nums);
