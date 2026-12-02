export default async function run(page, ui) {
  const results = [];

  // Test mobile viewport (375x667)
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(500);
  const mobileSnapshot = await ui.snapshot();
  results.push({
    viewport: 'mobile (375x667)',
    buttons: (mobileSnapshot.match(/button/g) || []).length,
    hasLayout: mobileSnapshot.includes('textbox'),
  });

  // Test tablet viewport (768x1024)
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.waitForTimeout(500);
  const tabletSnapshot = await ui.snapshot();
  results.push({
    viewport: 'tablet (768x1024)',
    buttons: (tabletSnapshot.match(/button/g) || []).length,
    hasLayout: tabletSnapshot.includes('textbox'),
  });

  // Test desktop viewport (1280x720)
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.waitForTimeout(500);
  const desktopSnapshot = await ui.snapshot();
  results.push({
    viewport: 'desktop (1280x720)',
    buttons: (desktopSnapshot.match(/button/g) || []).length,
    hasLayout: desktopSnapshot.includes('textbox'),
  });

  // Test large desktop (1920x1080)
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.waitForTimeout(500);
  const largeSnapshot = await ui.snapshot();
  results.push({
    viewport: 'large desktop (1920x1080)',
    buttons: (largeSnapshot.match(/button/g) || []).length,
    hasLayout: largeSnapshot.includes('textbox'),
  });

  return {
    success: true,
    results,
  };
}
