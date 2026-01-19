import React from 'react';
import { Image, ImageProps, ImageStyle, StyleProp } from 'react-native';

interface ImageAtomProps extends ImageProps {
  style?: StyleProp<ImageStyle>;
}

export default function ImageAtom({ style, ...props }: ImageAtomProps) {
  return <Image style={style} {...props} />;
}
