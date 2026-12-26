const urls = [
  'https://jsonplaceholder.typicode.com/todos/1',
  'https://jsonplaceholder.typicode.com/todos/2',
  'https://jsonplaceholder.typicode.com/todos/3'
];

async function getTodos() {
  const promises = urls.map(async (url, idx) => {
    const response = await fetch(url);
    const data = await response.json();
    console.log(`Received Todo ${idx + 1}:`, data);
  });

  await Promise.all(promises);
  console.log('Finished!');
}

getTodos();