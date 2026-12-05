import { ReactComponent as ArrowBackOutline } from '../assets/icons/ion/arrow-back-outline.svg';
import { ReactComponent as ArrowForwardOutline } from '../assets/icons/ion/arrow-forward-outline.svg';
import { ReactComponent as CheckmarkCircleOutline } from '../assets/icons/ion/checkmark-circle-outline.svg';
import { ReactComponent as DocumentTextOutline } from '../assets/icons/ion/document-text-outline.svg';
import { ReactComponent as LinkOutline } from '../assets/icons/ion/link-outline.svg';
import { ReactComponent as LogoGithub } from '../assets/icons/ion/logo-github.svg';
import { ReactComponent as LogoLinkedin } from '../assets/icons/ion/logo-linkedin.svg';
import { ReactComponent as LogoYoutube } from '../assets/icons/ion/logo-youtube.svg';
import { ReactComponent as OpenOutline } from '../assets/icons/ion/open-outline.svg';
import { ReactComponent as TrophyOutline } from '../assets/icons/ion/trophy-outline.svg';
import { ReactComponent as MenuOutline } from '../assets/icons/ion/menu-outline.svg';
import { ReactComponent as CloseOutline } from '../assets/icons/ion/close-outline.svg';
import { ReactComponent as ChevronDownOutline } from '../assets/icons/ion/chevron-down-outline.svg';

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
