import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';

interface Button2Props {
  label: string;
  onPress: () => void;
  color?: string;
  colorText?: string;
  disabled?: boolean;
  width?: number | string;
  height?: number;
  borderRadius?: number;
  fontSize?: number;
  fontWeight?:
    | 'normal'
    | 'bold'
    | '100'
    | '200'
    | '300'
    | '400'
    | '500'
    | '600'
    | '700'
    | '800'
    | '900';
  marginTop?: number;
  marginBottom?: number;
  borderWidth?: number;
  borderColor?: string;
}

const Button2: React.FC<Button2Props> = ({
  label,
  onPress,
  color = '#B644D9',
  colorText = '#ffffff',
  disabled = false,
  width = '100%',
  height = 50,
  borderRadius = 25,
  fontSize = 16,
  fontWeight = '600',
  marginTop = 20,
  marginBottom = 0,
  borderWidth = 0,
  borderColor = 'transparent',
}) => {
  const buttonStyle: ViewStyle = {
    backgroundColor: disabled ? '#CCCCCC' : color,
    width,
    height,
    borderRadius,
    marginTop,
    marginBottom,
    borderWidth,
    borderColor,
    opacity: disabled ? 0.6 : 1,
  };

  const textStyle: TextStyle = {
    color: disabled ? '#666666' : colorText,
    fontSize,
    fontWeight,
  };

  return (
    <TouchableOpacity
      style={[styles.button, buttonStyle]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}>
      <Text style={[styles.buttonText, textStyle]}>{label}</Text>
    </TouchableOpacity>
  );
};

export default Button2;

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    textAlign: 'center',
  },
});
