/**
 * ================================================================
 * FILE: src/lib/capacitor.ts
 * ================================================================
 *
 * PURPOSE:
 * Utility module for native mobile platform detection via Capacitor.
 *
 * FEATURES IMPLEMENTED:
 * - Native platform detection (`isNativePlatform()`)
 * - Current platform string getter (`getPlatform()`)
 * - Android check (`isAndroid()`)
 * - iOS check (`isIOS()`)
 *
 * HOW IT WORKS:
 * 1. Wraps Capacitor core methods (`Capacitor.isNativePlatform()`, `Capacitor.getPlatform()`).
 * 2. Provides clean boolean flags for rendering platform-specific UI.
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Capacitor } from '@capacitor/core';

/**
 * Returns true if running inside native Android or iOS Capacitor shell container.
 */
export const isNativePlatform = (): boolean => {
  return Capacitor.isNativePlatform();
};

/**
 * Returns current platform name ('web', 'android', or 'ios').
 */
export const getPlatform = (): string => {
  return Capacitor.getPlatform();
};

/**
 * Returns true if running natively on an Android device.
 */
export const isAndroid = (): boolean => {
  return Capacitor.getPlatform() === 'android';
};

/**
 * Returns true if running natively on an iOS device.
 */
export const isIOS = (): boolean => {
  return Capacitor.getPlatform() === 'ios';
};

