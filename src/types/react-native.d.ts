import 'react-native';

declare module 'react-native' {
  interface StatusBarProps {
    translucent?: boolean;
    backgroundColor?: string;
  }
}
