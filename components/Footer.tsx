import Link from 'next/link';
import { Twitter, Linkedin, Facebook, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a2540] text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <FooterColumn
            title="Products"
            links={['Link Management', 'QR Codes', 'Link-in-bio', 'Analytics']}
          />
          <FooterColumn
            title="Solutions"
            links={['Social Media', 'Digital Marketing', 'Customer Service', 'For Developers']}
          />
          <FooterColumn
            title="Resources"
            links={['Blog', 'Resource Library', 'Developers', 'Support']}
          />
          <FooterColumn
            title="Company"
            links={['About Bitly', 'Careers', 'Partners', 'Press']}
          />
          <FooterColumn
            title="Legal"
            links={['Privacy Policy', 'Cookie Policy', 'Terms of Service', 'Code of Conduct']}
          />
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm mb-4 md:mb-0">
            © 2025 Bitly Clone. All rights reserved.
          </div>
          <div className="flex space-x-6">
            <SocialIcon icon={<Twitter size={20} />} />
            <SocialIcon icon={<Linkedin size={20} />} />
            <SocialIcon icon={<Facebook size={20} />} />
            <SocialIcon icon={<Instagram size={20} />} />
            <SocialIcon icon={<Youtube size={20} />} />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h3 className="font-bold text-white mb-4">{title}</h3>
      <ul className="space-y-2">
        {links.map((link, index) => (
          <li key={index}>
            <Link href="#" className="hover:text-[#ee6c4d] transition-colors text-sm">
              {link}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <a href="#" className="hover:text-[#ee6c4d] transition-colors">
      {icon}
    </a>
  );
}
