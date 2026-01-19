import React from 'react';
import { StyleProp, Text, TextProps, TextStyle } from 'react-native';

interface TextAtomProps extends TextProps {
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
}

export default function TextAtom({ children, style, ...props }: TextAtomProps) {
  return (
    <Text style={style} {...props}>
      {children}
    </Text>
  );
}
