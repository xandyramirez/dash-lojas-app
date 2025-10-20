import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, View, Image, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import logo from '../../assets/miranda.png';

const DASHBOARD_URL = 'http://177.11.40.8/loja-limeira/dashboard.php';

export default function LojaLimeira() {
  const [loading, setLoading] = useState(true);

  return (
    <SafeAreaView style={styles.flex}>
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image source={logo} style={styles.logo} resizeMode="contain" />
      </View>

      {/* Loader */}
      {loading && <ActivityIndicator size="large" color="#007BFF" style={styles.loader} />}

      {/* WebView */}
      <WebView
        source={{ uri: DASHBOARD_URL }}
        javaScriptEnabled
        domStorageEnabled
        onLoadEnd={() => setLoading(false)}
        sharedCookiesEnabled={true}
        startInLoadingState={true}
        style={styles.webview}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  logoContainer: { height: 150, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  logo: { width: 200, height: 120 },
  loader: { position: 'absolute', top: '50%', left: '50%', marginLeft: -25, marginTop: -25 },
  webview: { flex: 1 },
});
