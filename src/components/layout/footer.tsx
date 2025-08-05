import { Building, Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';
import { lgaInfo } from '@/lib/data';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-6 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Building className="h-6 w-6 text-primary hidden md:block" />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built by {lgaInfo.name} Team. &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-4">
          {lgaInfo.socialMedia.twitter && (
            <Link href={lgaInfo.socialMedia.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
          )}
          {lgaInfo.socialMedia.facebook && (
            <Link href={lgaInfo.socialMedia.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
          )}
          {lgaInfo.socialMedia.instagram && (
            <Link href={lgaInfo.socialMedia.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
          )}
          {lgaInfo.socialMedia.linkedin && (
            <Link href={lgaInfo.socialMedia.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}
