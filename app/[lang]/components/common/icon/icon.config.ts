import { Github, HardDriveDownload, Linkedin, Mail, WorldShare } from "@deemlol/next-icons";

export const IconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  download: HardDriveDownload,
  globe: WorldShare
} as const;

export type IconKey = keyof typeof IconMap;