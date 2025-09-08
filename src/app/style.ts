// Используем import.meta.webpackContext вместо require.context
const requireStyles = import.meta.webpackContext("../", {
  recursive: true,
  regExp: /\.scss$/,
});

// Определяем массив с приоритетами
const priorityOrder = [
  "./app/styles/vars.scss",
  "./app/styles/palette.scss",
  "./app/styles/fonts.scss",
  "./app/styles/globalStyles.scss",
];

// Получаем все файлы
const allFiles = requireStyles.keys();

// Фильтруем файлы с учетом приоритета
const prioritizedStyles = priorityOrder.filter((name) =>
  allFiles.includes(name)
);

const otherStyles = allFiles.filter(
  (path) => !prioritizedStyles.includes(path)
);

// Объединяем массивы
const orderedFiles = [...prioritizedStyles, ...otherStyles];

// Импортируем файлы
orderedFiles.forEach((path) => requireStyles(path));
