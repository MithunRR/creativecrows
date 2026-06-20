// Central icon resolver — imports only the icons we actually use so the
// bundle stays small (avoids pulling in all of lucide-react).
import {
  Palette,
  Layout,
  Code2,
  Smartphone,
  Server,
  Cloud,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Terminal,
  AppWindow,
  Network,
  MessageCircle,
  ShoppingCart,
  Target,
  Database,
  Sparkles,
} from 'lucide-react'

const iconMap = {
  Palette,
  Layout,
  Code2,
  Smartphone,
  Server,
  Cloud,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Terminal,
  AppWindow,
  Network,
  MessageCircle,
  ShoppingCart,
  Target,
  Database,
}

export default function Icon({ name, ...props }) {
  const Cmp = iconMap[name] || Sparkles
  return <Cmp {...props} />
}
