import * as Iconsax from "iconsax-reactjs";
import type { Icon, IconProps } from "iconsax-reactjs";

// Iconsax has no brand logos
export { Github, Linkedin } from "lucide-react";

const twoTone = (Base: Icon) =>
  function TwoToneIcon(props: IconProps) {
    return <Base variant="TwoTone" {...props} />;
  };

export const ArrowLeft = twoTone(Iconsax.ArrowLeft);
export const ArrowRight = twoTone(Iconsax.ArrowRight);
export const Award = twoTone(Iconsax.Award);
export const BookOpen = twoTone(Iconsax.Book1);
export const Briefcase = twoTone(Iconsax.Briefcase);
export const Calendar = twoTone(Iconsax.Calendar);
export const Code = twoTone(Iconsax.Code);
export const Download = twoTone(Iconsax.DocumentDownload);
export const ExternalLink = twoTone(Iconsax.ExportSquare);
export const FileText = twoTone(Iconsax.DocumentText);
export const Heart = twoTone(Iconsax.Heart);
export const Home = twoTone(Iconsax.Home2);
export const Mail = twoTone(Iconsax.Sms);
export const MapPin = twoTone(Iconsax.Location);
export const Menu = twoTone(Iconsax.HamburgerMenu);
export const Moon = twoTone(Iconsax.Moon);
export const Phone = twoTone(Iconsax.Call);
export const Send = twoTone(Iconsax.Send2);
export const Star = twoTone(Iconsax.Star1);
export const Sun = twoTone(Iconsax.Sun1);
export const User = twoTone(Iconsax.User);
export const X = twoTone(Iconsax.CloseCircle);
export const Zap = twoTone(Iconsax.Flash);
