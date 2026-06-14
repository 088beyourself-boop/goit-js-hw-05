// Объявляем стрелочную функцию getUsersWithFriend
const getUsersWithFriend = (users, friendName) => {
  // Фильтруем массив пользователей
  return users.filter(user => user.friends.includes(friendName));
};

// Массив пользователей для проверки:
const allUsers = [
  { name: 'Moore Hensley', friends: ['Sharron Pace'] },
  { name: 'Sharlene Bush', friends: ['Briana Decker', 'Sharron Pace'] },
  {
    name: 'Ross Vazquez',
    friends: ['Marilyn Mcintosh', 'Padilla Garrison', 'Naomi Buckner'],
  },
  { name: 'Elma Head', friends: ['Goldie Gentry', 'Aisha Tran'] },
  { name: 'Carey Barr', friends: ['Jordan Sampson', 'Eddie Strong'] },
  { name: 'Blackburn Dotson', friends: ['Jacklyn Lucas', 'Linda Chapman'] },
  { name: 'Sheree Anthony', friends: ['Goldie Gentry', 'Briana Decker'] },
];

// Проверка работы функции:
console.log(getUsersWithFriend(allUsers, 'Briana Decker'));
// Поверне масив об'єктів для Sharlene Bush та Sheree Anthony

console.log(getUsersWithFriend(allUsers, 'Goldie Gentry'));
// Поверне масив об'єктів для Elma Head та Sheree Anthony

console.log(getUsersWithFriend(allUsers, 'Adrian Cross'));
// Поверне порожній масив []
