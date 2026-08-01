async function approveQrScan(scannedData) {
  const normalized = String(scannedData || '').trim();

  if (!normalized) {
    throw new Error('A scanned QR value is required');
  }

  const match = normalized.match(/productId[:=](.+)$/i);
  const productId = match ? match[1].trim() : normalized;

  return {
    approved: true,
    message: `QR scan approved for ${productId}`,
    productId,
    scannedData: normalized
  };
}

module.exports = { approveQrScan };
