import { Activity, Server, Bot, Shield, Search, Lock, HelpCircle } from "lucide-react";

const ICON_MAP: Record<string, any> = {
  Activity,
  Server,
  Bot,
  Shield,
  Search,
  Lock,
};

export function getIcon(name: string) {
  return ICON_MAP[name] || HelpCircle;
}
