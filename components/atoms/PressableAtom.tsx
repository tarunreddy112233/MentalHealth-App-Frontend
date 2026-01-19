import React from 'react';
import { Pressable, PressableProps, StyleProp, ViewStyle } from 'react-native';

interface PressableAtomProps extends PressableProps {
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

export default function PressableAtom({ children, style, ...props }: PressableAtomProps) {
  return (
    <Pressable style={style} {...props}>
      {children}
    </Pressable>
  );
}
