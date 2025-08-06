// components/AppHeader.js
import React from 'react';
import { Appbar, useTheme } from 'react-native-paper';

export default function AppHeader({ navigation, back, title }) {
  const theme = useTheme();

  return (
    <Appbar.Header
      style={{ backgroundColor: theme.colors.primary }}
      statusBarHeight={30}
    >
      {back ? <Appbar.BackAction onPress={navigation.goBack} color={theme.colors.onPrimary} /> : null}
      <Appbar.Content
        title={title}
        titleStyle={{
          color: theme.colors.onPrimary,
          fontWeight: 'bold',
          fontSize: 20,
        }}
      />
    </Appbar.Header>
  );
}
