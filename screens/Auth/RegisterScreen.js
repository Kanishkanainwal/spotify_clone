import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { globalStyles } from '../../styles/themes';
import { COLORS, SPACING } from '../../utils/constants';

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [username, setUsername] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [gender, setGender] = useState('');
  const { signIn } = useAuth();

  const handleRegister = () => {
    // In a real app, you would validate and register the user
    if (email && password && confirmPassword && username) {
      if (password !== confirmPassword) {
        alert("Passwords don't match");
        return;
      }
      signIn({ email, name: username });
    }
  };

  return (
    <ScrollView style={[globalStyles.container, styles.container]}>
      <Text style={globalStyles.title}>Sign up for Spotify</Text>
      
      <TextInput
        style={globalStyles.input}
        placeholder="Email address"
        placeholderTextColor={COLORS.textSecondary}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      
      <TextInput
        style={globalStyles.input}
        placeholder="Password"
        placeholderTextColor={COLORS.textSecondary}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      
      <TextInput
        style={globalStyles.input}
        placeholder="Confirm Password"
        placeholderTextColor={COLORS.textSecondary}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />
      
      <TextInput
        style={globalStyles.input}
        placeholder="Username"
        placeholderTextColor={COLORS.textSecondary}
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />
      
      <TextInput
        style={globalStyles.input}
        placeholder="Birth date (MM/DD/YYYY)"
        placeholderTextColor={COLORS.textSecondary}
        value={birthDate}
        onChangeText={setBirthDate}
      />
      
      <TextInput
        style={globalStyles.input}
        placeholder="Gender (optional)"
        placeholderTextColor={COLORS.textSecondary}
        value={gender}
        onChangeText={setGender}
      />
      
      <TouchableOpacity style={globalStyles.button} onPress={handleRegister}>
        <Text style={globalStyles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.footerLink}>Log in</Text>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.terms}>
        By clicking on Sign up, you agree to Spotify's Terms and Conditions of Use.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: SPACING.xl,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: SPACING.xl,
    marginBottom: SPACING.lg,
  },
  footerText: {
    color: COLORS.textSecondary,
    marginRight: SPACING.xs,
  },
  footerLink: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  terms: {
    color: COLORS.textSecondary,
    fontSize: 12,
    textAlign: 'center',
    marginTop: SPACING.lg,
    lineHeight: 18,
  },
});