import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { Collapsible } from '@/components/ui/collapsible';
import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';
import { useAppTheme } from '@/src/store/themeStore';

export default function TabTwoScreen() {
  const { colors, isDark } = useAppTheme();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
            color: colors.textMain // Added explicit theme color
          }}>
          Explore
        </ThemedText>
      </ThemedView>
      <ThemedText style={{ color: colors.textMain }}>This app includes example code to help you get started.</ThemedText>
      <Collapsible title="File-based routing">
        <ThemedText style={{ color: colors.textMain }}>
          This app has two screens:{' '}
          <ThemedText type="defaultSemiBold" style={{ color: colors.textMain }}>app/(tabs)/index.tsx</ThemedText> and{' '}
          <ThemedText type="defaultSemiBold" style={{ color: colors.textMain }}>app/(tabs)/explore.tsx</ThemedText>
        </ThemedText>
        <ThemedText style={{ color: colors.textMain }}>
          The layout file in <ThemedText type="defaultSemiBold" style={{ color: colors.textMain }}>app/(tabs)/_layout.tsx</ThemedText>{' '}
          sets up the tab navigator.
        </ThemedText>
        <ExternalLink href="https://docs.expo.dev/router/introduction">
          <ThemedText type="link" style={{ color: colors.primary }}>Learn more</ThemedText>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="Android, iOS, and web support">
        <ThemedText style={{ color: colors.textMain }}>
          You can open this project on Android, iOS, and the web. To open the web version, press{' '}
          <ThemedText type="defaultSemiBold" style={{ color: colors.textMain }}>w</ThemedText> in the terminal running this project.
        </ThemedText>
      </Collapsible>
      <Collapsible title="Images">
        <ThemedText style={{ color: colors.textMain }}>
          For static images, you can use the <ThemedText type="defaultSemiBold" style={{ color: colors.textMain }}>@2x</ThemedText> and{' '}
          <ThemedText type="defaultSemiBold" style={{ color: colors.textMain }}>@3x</ThemedText> suffixes to provide files for
          different screen densities
        </ThemedText>
        <Image
          source={require('@/assets/images/react-logo.png')}
          style={{ width: 100, height: 100, alignSelf: 'center' }}
        />
        <ExternalLink href="https://reactnative.dev/docs/images">
          <ThemedText type="link" style={{ color: colors.primary }}>Learn more</ThemedText>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="Light and dark mode components">
        <ThemedText style={{ color: colors.textMain }}>
          This template has light and dark mode support. The{' '}
          <ThemedText type="defaultSemiBold" style={{ color: colors.textMain }}>useColorScheme()</ThemedText> hook lets you inspect
          what the user&apos;s current color scheme is, and so you can adjust UI colors accordingly.
        </ThemedText>
        <ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/">
          <ThemedText type="link" style={{ color: colors.primary }}>Learn more</ThemedText>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="Animations">
        <ThemedText style={{ color: colors.textMain }}>
          This template includes an example of an animated component. The{' '}
          <ThemedText type="defaultSemiBold" style={{ color: colors.textMain }}>components/HelloWave.tsx</ThemedText> component uses
          the powerful{' '}
          <ThemedText type="defaultSemiBold" style={{ fontFamily: Fonts.mono, color: colors.textMain }}>
            react-native-reanimated
          </ThemedText>{' '}
          library to create a waving hand animation.
        </ThemedText>
        {Platform.select({
          ios: (
            <ThemedText style={{ color: colors.textMain }}>
              The <ThemedText type="defaultSemiBold" style={{ color: colors.textMain }}>components/ParallaxScrollView.tsx</ThemedText>{' '}
              component provides a parallax effect for the header image.
            </ThemedText>
          ),
        })}
      </Collapsible>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});
