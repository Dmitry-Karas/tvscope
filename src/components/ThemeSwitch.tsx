import { Moon, Sun } from 'lucide-react'
import { Switch } from '@/components/ui/switch'
import { useTheme } from '@/hooks/useTheme'

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="flex items-center gap-2">
      <Sun className="size-4" aria-hidden="true" />
      <Switch
        aria-label="Dark theme"
        className="data-unchecked:bg-muted-foreground"
        checked={theme === 'dark'}
        onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
      />
      <Moon className="size-4" aria-hidden="true" />
    </div>
  )
}
