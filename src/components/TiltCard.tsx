import { ReactNode } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  tiltAmount?: number;
  glareEnabled?: boolean;
  scale?: number;
}

// Plain wrapper: the tilt and glare effect was removed, props are kept so existing usages still compile.
const TiltCard = ({ children, className = "" }: TiltCardProps) => (
  <div className={`relative ${className}`}>{children}</div>
);

export default TiltCard;
