
import React from 'react';
import { PARTNER_LOGOS } from '../../constants';

const LogoCloud: React.FC = () => {
  const logos = [...PARTNER_LOGOS, ...PARTNER_LOGOS]; // Duplicate for seamless scroll

  return (
    <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
      <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-logo-scroll hover:[animation-play-state:paused]">
        {logos.map((logo, index) => (
          <li key={index}>
            <img src={logo} alt={`Partner logo ${index + 1}`} className="h-10 w-auto object-contain" />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LogoCloud;
