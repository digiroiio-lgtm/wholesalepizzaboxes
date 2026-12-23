import { iconSvg, type IconName } from "@/lib/icons";

export const Icon = ({ name, size = 24, className = "" }: { name: IconName; size?: number; className?: string }) => (
  <span aria-hidden className={`inline-flex shrink-0 ${className}`} dangerouslySetInnerHTML={{ __html: iconSvg(name, size) }} />
);

/** Icon in a soft square, for cards and section headings. */
export const IconTile = ({ name }: { name: IconName }) => <Icon name={name} size={22} className="icon-tile" />;
