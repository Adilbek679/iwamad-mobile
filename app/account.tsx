import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [minutesLeft, setMinutesLeft] = useState<number | null>(null);

  // read the token of the signed-in user and work out how long it is valid
  useEffect(() => {
    if (user) {
      user.getIdToken().then((token) => {
        const payload = decodeTokenPayload(token);
        setMinutesLeft(Math.round((payload.exp * 1000 - Date.now()) / 60000));
      });
    }
  }, [user]);

  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <Text style={styles.info}>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Signed in as {user.email}</Text>
      {minutesLeft !== null && (
        <Text style={styles.info}>Token expires in {minutesLeft} min</Text>
      )}
      <Pressable onPress={() => signOutUser()} style={styles.button}>
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  info: {
    fontSize: 16,
    color: '#5b6472',
  },
  button: {
    minHeight: 44,
    marginTop: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#b91c1c',
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 18,
    color: '#ffffff',
  },
});
