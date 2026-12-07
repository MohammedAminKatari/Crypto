import useAuth from '../context/useAuth.js'
import { translate } from './messages.js'

export default function useTranslation() {
  const { language } = useAuth()
  return (message, values) => translate(message, language, values)
}
