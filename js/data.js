// ==========================================================================
// data.js — массив товаров (каталог котиков питомника)
// ==========================================================================
// Требования:
// • 8–12 товаров (здесь 10)
// • единая структура: id, title, category, price, isAvailable + доп. поля
// • id уникальны
// • price — число, а не строка
// • category совпадает со значениями <option value> в фильтре catalog.html
// ==========================================================================

const products = [
  {
    id: 1,
    title: 'Барсик',
    category: 'mainecoon',
    price: 100000,
    isAvailable: true,
    image: 'images/cat-1.jpg',
    description: 'Рыжий мейн-кун, 3 месяца. Здоровый, игривый, с отличной родословной.',
    age: '3 месяца',
    color: 'Рыжий табби',
    gender: 'Мальчик'
  },
  {
    id: 2,
    title: 'Мурка',
    category: 'british',
    price: 150000,
    isAvailable: true,
    image: 'images/cat-2.jpg',
    description: 'Серая британка, 2 месяца. Спокойная и ласковая.',
    age: '2 месяца',
    color: 'Голубой',
    gender: 'Девочка'
  },
  {
    id: 3,
    title: 'Симба',
    category: 'persian',
    price: 200000,
    isAvailable: true,
    image: 'images/cat-3.jpg',
    description: 'Белый перс, 4 месяца. Тихий и домашний.',
    age: '4 месяца',
    color: 'Белый',
    gender: 'Мальчик'
  },
  {
    id: 4,
    title: 'Луна',
    category: 'british',
    price: 120000,
    isAvailable: true,
    image: 'images/cat-4.jpg',
    description: 'Чёрная британка, 3 месяца. Грациозная и независимая.',
    age: '3 месяца',
    color: 'Чёрный',
    gender: 'Девочка'
  },
  {
    id: 5,
    title: 'Марсик',
    category: 'persian',
    price: 180000,
    isAvailable: false,
    image: 'images/cat-5.jpg',
    description: 'Рыжий перс, 2 месяца. Пушистый красавец (уже зарезервирован).',
    age: '2 месяца',
    color: 'Рыжий',
    gender: 'Мальчик'
  },
  {
    id: 6,
    title: 'Вискас',
    category: 'mainecoon',
    price: 110000,
    isAvailable: true,
    image: 'images/cat-6.jpg',
    description: 'Серый мейн-кун, 4 месяца. Крупный и дружелюбный.',
    age: '4 месяца',
    color: 'Серый табби',
    gender: 'Мальчик'
  },
  {
    id: 7,
    title: 'Соня',
    category: 'siberian',
    price: 90000,
    isAvailable: true,
    image: 'images/cat-1.jpg',
    description: 'Сибирская кошка, 3 месяца. Ласковая и спокойная.',
    age: '3 месяца',
    color: 'Торти',
    gender: 'Девочка'
  },
  {
    id: 8,
    title: 'Тимофей',
    category: 'siberian',
    price: 95000,
    isAvailable: true,
    image: 'images/cat-2.jpg',
    description: 'Сибирский кот, 2 месяца. Игривый и любопытный.',
    age: '2 месяца',
    color: 'Коричневый',
    gender: 'Мальчик'
  },
  {
    id: 9,
    title: 'Ася',
    category: 'mainecoon',
    price: 130000,
    isAvailable: true,
    image: 'images/cat-3.jpg',
    description: 'Мейн-кун, 3 месяца. Величественная и нежная.',
    age: '3 месяца',
    color: 'Черепаховый',
    gender: 'Девочка'
  },
  {
    id: 10,
    title: 'Феликс',
    category: 'persian',
    price: 170000,
    isAvailable: false,
    image: 'images/cat-4.jpg',
    description: 'Персидский кот, 4 месяца. Роскошная шерсть (уже зарезервирован).',
    age: '4 месяца',
    color: 'Кремовый',
    gender: 'Мальчик'
  }
];

// Словарь человекочитаемых названий категорий (для бейджей и таблицы).
const categoryLabels = {
  mainecoon: 'Мейн-кун',
  british: 'Британская',
  persian: 'Персидская',
  siberian: 'Сибирская'
};

// ==========================================================================
// УТИЛИТЫ — общие функции, доступные всем скриптам
// ==========================================================================

// Форматирование цены: 100000 -> "100 000 ₽"
function formatPrice(value) {
  return value.toLocaleString('ru-RU') + ' ₽';
}