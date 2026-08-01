import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, Button, Pressable, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import { API_PREFIX } from '../../../config/api';

function extractProductId(data: string): string | null {
  try {
    const parsed: unknown = JSON.parse(data);
    if (typeof parsed !== 'object' || parsed === null || !('productId' in parsed)) {
      return null;
    }

    const productId = (parsed as { productId?: unknown }).productId;
    return typeof productId === 'string' && productId.trim() ? productId.trim() : null;
  } catch {
    return null;
  }
}

export default function QrScannerScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [hasScanned, setHasScanned] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastScannedValue, setLastScannedValue] = useState<string | null>(null);

  useEffect(() => {
    if (permission && !permission.granted) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  const statusMessage = useMemo(() => {
    if (isSubmitting) {
      return 'Sending approval request...';
    }

    if (hasScanned) {
      return 'Scan complete. Tap retry to scan another code.';
    }

    return 'Point your camera at a product QR code.';
  }, [hasScanned, isSubmitting]);

  const resetScanner = () => {
    setHasScanned(false);
    setScanError(null);
    setLastScannedValue(null);
  };

  const handleBarcodeScanned = async ({ data }: { data: string }) => {
    if (hasScanned || isSubmitting) {
      return;
    }

    const productId = extractProductId(data);
    setHasScanned(true);
    setLastScannedValue(data);

    if (!productId) {
      setScanError('This QR code does not contain a valid product identifier.');
      return;
    }

    setIsSubmitting(true);
    setScanError(null);

    try {
      const response = await fetch(`${API_PREFIX}/qr/approve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scannedData: data })
      });

      const json = await response.json();
      if (!response.ok) {
        throw new Error(json.message || 'Approval request failed');
      }

      Alert.alert('QR approved', json.data?.message || 'The QR code was accepted.');
      router.push({ pathname: '/products/details', params: { productId } });
    } catch (error) {
      setScanError(error instanceof Error ? error.message : 'Unable to process this QR code.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!permission) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.message}>Checking camera permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.centered}>
        <Text style={styles.title}>Camera access needed</Text>
        <Text style={styles.message}>Camera access is required to scan product QR codes.</Text>
        <Button title="Allow camera access" onPress={() => requestPermission()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scan Product QR</Text>
      <Text style={styles.helper}>{statusMessage}</Text>
      <View style={styles.cameraFrame}>
        <CameraView
          style={styles.camera}
          facing="back"
          barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
          onBarcodeScanned={hasScanned ? undefined : handleBarcodeScanned}
        />
      </View>
      {isSubmitting ? (
        <View style={styles.statusCard}>
          <ActivityIndicator size="small" color="#2563eb" />
          <Text style={styles.message}>Submitting approval…</Text>
        </View>
      ) : null}
      {scanError ? <Text style={styles.error}>{scanError}</Text> : null}
      {lastScannedValue ? <Text style={styles.scanValue}>Last scan: {lastScannedValue}</Text> : null}
      <View style={styles.actions}>
        {hasScanned && !isSubmitting ? (
          <Pressable style={styles.primaryButton} onPress={resetScanner}>
            <Text style={styles.primaryButtonText}>Scan again</Text>
          </Pressable>
        ) : null}
        <Pressable style={styles.secondaryButton} onPress={() => router.back()}>
          <Text style={styles.secondaryButtonText}>Back</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#f8fafc' },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 8, color: '#0f172a' },
  helper: { marginBottom: 16, color: '#475569' },
  cameraFrame: { flex: 1, borderRadius: 18, overflow: 'hidden', marginBottom: 16, borderWidth: 1, borderColor: '#dbeafe' },
  camera: { flex: 1 },
  statusCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 12 },
  message: { textAlign: 'center', marginBottom: 8, color: '#334155' },
  error: { color: '#c62828', textAlign: 'center', marginBottom: 12 },
  scanValue: { color: '#64748b', fontSize: 12, marginBottom: 12, textAlign: 'center' },
  actions: { gap: 10 },
  primaryButton: { backgroundColor: '#2563eb', paddingVertical: 12, borderRadius: 999, alignItems: 'center' },
  primaryButtonText: { color: '#fff', fontWeight: '600' },
  secondaryButton: { borderWidth: 1, borderColor: '#cbd5e1', paddingVertical: 12, borderRadius: 999, alignItems: 'center', backgroundColor: '#fff' },
  secondaryButtonText: { color: '#0f172a', fontWeight: '600' }
});
