// Объявляем стрелочную функцию getTotalBalanceByGender
const getTotalBalanceByGender = (users, gender) => {
  return (
    users
      // Шаг 1: Фильтруем пользователей по полу
      .filter(user => user.gender === gender)
      // Шаг 2: Суммируем баланс оставшихся пользователей
      .reduce((total, user) => total + user.balance, 0)
  );
};

// Массив для проверки:
const clients = [
  { name: 'Moore Hensley', gender: 'male', balance: 2811 },
  { name: 'Sharlene Bush', gender: 'female', balance: 3821 },
  { name: 'Ross Vazquez', gender: 'male', balance: 3793 },
  { name: 'Elma Head', gender: 'female', balance: 2278 },
  { name: 'Carey Barr', gender: 'male', balance: 3951 },
  { name: 'Blackburn Dotson', gender: 'male', balance: 1498 },
  { name: 'Sheree Anthony', gender: 'female', balance: 2764 },
];

// Проверка работы функции:
console.log(getTotalBalanceByGender(clients, 'male')); // 12053
console.log(getTotalBalanceByGender(clients, 'female')); // 8863
