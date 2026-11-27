import { IconKey, IconMap } from "./icon.config";

export default function IconCustom({
    size = 24,
    icon,
    color = "currentColor",
    strokeWidth = 2,
}:{
    size?: number;
    icon: IconKey;
    color?: string;
    strokeWidth?: number;
}) {
    const IconComponent = IconMap[icon];
    return <IconComponent size={size} color={color} strokeWidth={strokeWidth} />;
}