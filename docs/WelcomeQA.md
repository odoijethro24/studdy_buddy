
# Study Buddy: Welcome UI QA Checklist

Manual verification steps for the `feature/ui-welcome-refresh` branch.

## 1. Personalization & Greeting
- [ ] Ensure greeting changes correctly between Morning/Afternoon/Evening.
- [ ] Verify that the name displayed matches the student's name from Onboarding.
- [ ] Check that the class (e.g., S.3 Green) is accurately displayed in the sub-header.

## 2. Energy Indicator
- [ ] Verify the energy indicator icon changes state (Peak/Steady/Gentle) based on the current energy level.
- [ ] Check the "pulsing" animation on the gauge for smoothness.

## 3. Theme & Accessibility
- [ ] Toggle System Dark/Light mode and verify immediate UI adaptation to White/Dark base.
- [ ] Check for WCAG contrast compliance on all text over card surfaces.
- [ ] Verify that Quick-Start cards have a minimum 48dp touch target height.
- [ ] Ensure TalkBack labels correctly read out "Today's Tasks", "Start Pomodoro", and "Happy Corner".

## 4. Animation & Motion
- [ ] Toggle "Reduce Motion" in Settings and verify Lottie/Parallax particles disappear.
- [ ] Verify Shared Element layout animations for Quick-Start cards (layoutId transitions).
- [ ] Check for frame drops during scroll on the Dashboard with 20+ tasks.

## 5. Microcopy Audit
- [ ] Read through 10+ Tip Strip rotations to ensure zero AI references.
- [ ] Verify that all text is human-written, positive, and educational.
