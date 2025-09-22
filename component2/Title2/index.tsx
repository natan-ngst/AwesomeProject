import React from 'react';
import {Text, StyleSheet} from 'react-native';

interface Title2Props {
  text: string;
  fontSize?: number;
  color?: string;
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
  textAlign?: 'auto' | 'left' | 'right' | 'center' | 'justify';
  marginBottom?: number;
}

const Title2: React.FC<Title2Props> = ({
  text,
  fontSize = 32,
  color = '#000',
  fontWeight = 'bold',
  textAlign = 'left',
  marginBottom = 40,
}) => {
  return (
    <Text
      style={[
        styles.title,
        {
          fontSize,
          color,
          fontWeight,
          textAlign,
          marginBottom,
        },
      ]}>
      {text}
    </Text>
  );
};

export default Title2;

const styles = StyleSheet.create({
  title: {
    // Default styles akan di-override oleh props
  },
});
