export type AppTheme = 'dopamine' | 'morandi'

export type ThemeOption = {
  value: AppTheme
  label: string
  description: string
  chips: string[]
}

const themeStorageKey = 'bilingual-family-reader:theme'
const defaultTheme: AppTheme = 'dopamine'

export const themeOptions: ThemeOption[] = [
  {
    value: 'dopamine',
    label: '多巴胺漫画风',
    description: '高饱和、强对比、像儿童绘本封面一样明快热闹。',
    chips: ['番茄红', '亮黄', '湖蓝', '青草绿'],
  },
  {
    value: 'morandi',
    label: '莫兰迪温柔风',
    description: '低饱和、柔和安静，更适合睡前和长时间阅读。',
    chips: ['雾紫', '奶油米', '鼠尾草绿', '灰粉'],
  },
]

export function getStoredTheme(): AppTheme {
  const storedTheme = window.localStorage.getItem(themeStorageKey)
  return storedTheme === 'morandi' || storedTheme === 'dopamine' ? storedTheme : defaultTheme
}

export function applyTheme(theme: AppTheme): void {
  document.documentElement.dataset.theme = theme
}

export function saveTheme(theme: AppTheme): void {
  window.localStorage.setItem(themeStorageKey, theme)
  applyTheme(theme)
}

export function initializeTheme(): AppTheme {
  const theme = getStoredTheme()
  applyTheme(theme)
  return theme
}
