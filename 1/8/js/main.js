console.log(JSON.stringify(
  {
    mode: import.meta.env.MODE,
    apiUrl: import.meta.env.VITE_API_URL,
    appName: import.meta.env.VITE_APP_NAME
  },
  null,
  2
))
