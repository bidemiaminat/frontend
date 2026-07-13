import { boot } from 'quasar/wrappers'
import axios from 'axios'

const api = axios.create({
  baseURL: 'https://backend-1pm4.onrender.com'
})

export default boot(({ app }) => {
  app.config.globalProperties.$api = api
})

export { api }