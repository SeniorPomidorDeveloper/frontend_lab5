import axios from 'axios';

const url = 'https://json.geoiplookup.io/';

async function run() {
  try {
    const response = await axios.get(url, {
      validateStatus: () => true
    });

    console.log(`Статус: ${response.status}`);
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.log('Ошибка в Node.js:');
    console.log(error.message);
  }
}

run();
