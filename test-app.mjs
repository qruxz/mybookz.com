export default async function run(page, ui) {
  // Test 1: Click "+ New" button
  const snapshot = await ui.snapshot();
  const newButton = snapshot.match(/@(e\d+) button "\+ New"/)?.[1];
  if (!newButton) return { error: 'New button not found', snapshot };

  await ui.click(newButton);
  await page.waitForTimeout(500);

  // Test 2: Check if new note was created
  const afterSnapshot = await ui.snapshot();
  const hasMultipleNotes = (afterSnapshot.match(/button/g) || []).length > 20;

  // Test 3: Toggle dark mode
  const nightButton = afterSnapshot.match(/@(e\d+) button "🌙 Night"/)?.[1];
  if (nightButton) {
    await ui.click(nightButton);
    await page.waitForTimeout(300);
  }

  // Test 4: Click Tick view
  const tickSnapshot = await ui.snapshot();
  const tickButton = tickSnapshot.match(/@(e\d+) button "Tick view"/)?.[1];
  if (tickButton) {
    await ui.click(tickButton);
    await page.waitForTimeout(300);
  }

  return {
    success: true,
    hasMultipleNotes,
    darkModeToggled: !!nightButton,
    tickViewToggled: !!tickButton,
  };
}
