import React from 'react';
import { View, Text} from 'react-native';
import { globalStyles as styles } from '../global';

export default function Home() {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>Bem-vindo à nossa empresa</Text>
      <Text>Somos líderes em soluções tecnológicas para o seu negócio.</Text>
    </View>
  );
}