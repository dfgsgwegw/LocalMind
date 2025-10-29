import { Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface EncryptionBadgeProps {
  isEncrypted: boolean;
  className?: string;
}

export function EncryptionBadge({ isEncrypted, className = "" }: EncryptionBadgeProps) {
  if (!isEncrypted) return null;
  
  return (
    <Badge 
      variant="outline" 
      className={`gap-1.5 text-xs font-mono bg-green-500/10 border-green-500/30 text-green-400 ${className}`}
      data-testid="badge-encrypted"
    >
      <Lock className="w-3 h-3" />
      Encrypted
    </Badge>
  );
}
