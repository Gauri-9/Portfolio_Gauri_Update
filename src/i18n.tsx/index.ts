// lightweight i18n placeholder - extend if needed
import local from './local/index'

export const i18n = {
  t: (key: string) => {
    return (local as Record<string, string>)[key] ?? key
  }
}
export default i18n
