import axios from 'axios';

const url = 'https://vk.com';

async function run() {
  try {
    const response = await axios.get(url, {
      validateStatus: () => true
    });

    console.log(`Статус: ${response.status}`);
    console.log(String(response.data));
  } catch (error) {
    console.log('Ошибка в Node.js:');
    console.log(error.message);
  }
}

run();
