const compose = (...fns) => {
  const handlers = [];

  const composed = x => {
    let result = x;
    try {
      for (let i = fns.length - 1; i >= 0; i--) {
        result = fns[i](result);
      }
      return result;
    } catch (error) {
      for (const handler of handlers) {
        handler(error);
      }
      return undefined;
    }
  };

  composed.on = (event, handler) => {
    if (event === 'error' && typeof handler === 'function') {
      handlers.push(handler);
    }
    return composed; // для возможности цепочки вызовов (chaining)
  };

  return composed;
};

const inc = x => ++x;
const fail = () => { throw new Error('Что-то пошло не так'); };
const cube = x => x ** 3;

const f = compose(inc, fail, cube);

f.on('error', e => {
  console.error('Перехвачена ошибка:', e.message);
});

const res = f(2); // Выведет в консоль: "Перехвачена ошибка: Что-то пошло не так"
console.log(res); // undefined