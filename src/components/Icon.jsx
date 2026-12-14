import ArrowBackOutline from '../assets/icons/ion/arrow-back-outline.svg?react';
import ArrowForwardOutline from '../assets/icons/ion/arrow-forward-outline.svg?react';
import CheckmarkCircleOutline from '../assets/icons/ion/checkmark-circle-outline.svg?react';
import DocumentTextOutline from '../assets/icons/ion/document-text-outline.svg?react';
import LinkOutline from '../assets/icons/ion/link-outline.svg?react';
import LogoGithub from '../assets/icons/ion/logo-github.svg?react';
import LogoLinkedin from '../assets/icons/ion/logo-linkedin.svg?react';
import LogoYoutube from '../assets/icons/ion/logo-youtube.svg?react';
import OpenOutline from '../assets/icons/ion/open-outline.svg?react';
import TrophyOutline from '../assets/icons/ion/trophy-outline.svg?react';
import MenuOutline from '../assets/icons/ion/menu-outline.svg?react';
import CloseOutline from '../assets/icons/ion/close-outline.svg?react';
import ChevronDownOutline from '../assets/icons/ion/chevron-down-outline.svg?react';
// Brand marks from Simple Icons (CC0)
import LogoDevpost from '../assets/icons/brand/logo-devpost.svg?react';
import LogoItchio from '../assets/icons/brand/logo-itchio.svg?react';

import './Icon.css';

// Ionicons (MIT), bundled so no icon depends on another site being reachable
const ICONS = {
    'arrow-back-outline': ArrowBackOutline,
    'arrow-forward-outline': ArrowForwardOutline,
    'checkmark-circle-outline': CheckmarkCircleOutline,
    'document-text-outline': DocumentTextOutline,
    'link-outline': LinkOutline,
    'logo-github': LogoGithub,
    'logo-linkedin': LogoLinkedin,
    'logo-youtube': LogoYoutube,
    'open-outline': OpenOutline,
    'trophy-outline': TrophyOutline,
    'menu-outline': MenuOutline,
    'close-outline': CloseOutline,
    'chevron-down-outline': ChevronDownOutline,
    'logo-devpost': LogoDevpost,
    'logo-itchio': LogoItchio,
};

/** A decorative icon, sized by font-size. Give an icon-only control its own aria-label */
export default function Icon({ name, className = '' }) {
    const Svg = ICONS[name];
    return (
        <span className={['icon', className].filter(Boolean).join(' ')} aria-hidden="true">
            <Svg focusable="false" />
        </span>
    );
}
