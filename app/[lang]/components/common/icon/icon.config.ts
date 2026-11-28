import {
  ArrowLeft,
  ArrowRight,
  Github,
  HardDriveDownload,
  Linkedin,
  Mail,
  WorldShare,
} from "@deemlol/next-icons";

export const IconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  download: HardDriveDownload,
  globe: WorldShare,
  arrowRight: ArrowRight,
  arrowLeft: ArrowLeft,
} as const;

export type IconKey = keyof typeof IconMap;
