import React from 'react';
import { SvgXml } from 'react-native-svg';
import { LOGO_SVG } from '../logoSvg';

export const Logo = ({ size = 40 }: { size?: number }) => <SvgXml xml={LOGO_SVG} width={size} height={size} />;
