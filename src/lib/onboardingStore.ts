export interface UserOnboardingProfile {
  onboardingCompleted: boolean;
  mission0Completed: boolean;
  selectedGoal: string;
  selectedPath: string;
  startingLevel: string;
  experienceLevel: string;
  recommendedTrack: string;
  startingMissionId: string;
  startingMissionTitle: string;
  currentMissionId: string | null;
  completedMissionsCount: number;
  totalMissionsCount: number;
  xp: number;
  badges: string[];
  completedAt?: string;
}

const STORAGE_KEY = "makemistakes_user_onboarding";

export function getOnboardingProfile(): UserOnboardingProfile {
  if (typeof window === "undefined") {
    return {
      onboardingCompleted: false,
      mission0Completed: false,
      selectedGoal: "🚀 Get a Software Job",
      selectedPath: "🤖 AI Engineering",
      startingLevel: "Explorer",
      experienceLevel: "Intermediate",
      recommendedTrack: "AI Engineering & Multi-Agent Systems",
      startingMissionId: "mission-0",
      startingMissionTitle: "Understanding MakeMistakes",
      currentMissionId: null,
      completedMissionsCount: 0,
      totalMissionsCount: 10,
      xp: 0,
      badges: [],
    };
  }

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      return {
        onboardingCompleted: false,
        mission0Completed: false,
        selectedGoal: "🚀 Get a Software Job",
        selectedPath: "🤖 AI Engineering",
        startingLevel: "Explorer",
        experienceLevel: "Intermediate",
        recommendedTrack: "AI Engineering & Multi-Agent Systems",
        startingMissionId: "mission-0",
        startingMissionTitle: "Understanding MakeMistakes",
        currentMissionId: null,
        completedMissionsCount: 0,
        totalMissionsCount: 10,
        xp: 0,
        badges: [],
        ...parsed,
      };
    }
  } catch (e) {
    console.warn("Could not read onboarding profile from localStorage", e);
  }

  return {
    onboardingCompleted: false,
    mission0Completed: false,
    selectedGoal: "🚀 Get a Software Job",
    selectedPath: "🤖 AI Engineering",
    startingLevel: "Explorer",
    experienceLevel: "Intermediate",
    recommendedTrack: "AI Engineering & Multi-Agent Systems",
    startingMissionId: "mission-0",
    startingMissionTitle: "Understanding MakeMistakes",
    currentMissionId: null,
    completedMissionsCount: 0,
    totalMissionsCount: 10,
    xp: 0,
    badges: [],
  };
}

export function saveOnboardingProfile(profile: Partial<UserOnboardingProfile>): UserOnboardingProfile {
  const current = getOnboardingProfile();
  const updated: UserOnboardingProfile = {
    ...current,
    ...profile,
  };

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.warn("Failed to write onboarding profile to localStorage", e);
    }
  }

  return updated;
}

export function completeOnboardingSteps(profile: Partial<UserOnboardingProfile>): UserOnboardingProfile {
  return saveOnboardingProfile({
    ...profile,
    onboardingCompleted: true,
    mission0Completed: false,
  });
}

export function completeMissionZero(xpEarned: number = 100, badgeEarned: string = "First Mistake"): UserOnboardingProfile {
  const current = getOnboardingProfile();
  const existingBadges = current.badges || [];
  const updatedBadges = existingBadges.includes(badgeEarned) ? existingBadges : [...existingBadges, badgeEarned];

  return saveOnboardingProfile({
    onboardingCompleted: true,
    mission0Completed: true,
    completedMissionsCount: Math.max(current.completedMissionsCount, 1),
    xp: (current.xp || 0) + xpEarned,
    badges: updatedBadges,
    completedAt: new Date().toISOString(),
  });
}

// TODO:
// Current onboarding progress is stored in localStorage.
// This is a temporary development implementation.
// Migrate onboarding state to the authenticated user's database profile
// so onboarding progress becomes user-specific instead of browser-specific.

export function resetOnboardingForNewUser(): UserOnboardingProfile {
  const freshProfile: UserOnboardingProfile = {
    onboardingCompleted: false,
    mission0Completed: false,
    selectedGoal: "🚀 Get a Software Job",
    selectedPath: "🤖 AI Engineering",
    startingLevel: "Explorer",
    experienceLevel: "Intermediate",
    recommendedTrack: "AI Engineering & Multi-Agent Systems",
    startingMissionId: "mission-0",
    startingMissionTitle: "Understanding MakeMistakes",
    currentMissionId: null,
    completedMissionsCount: 0,
    totalMissionsCount: 10,
    xp: 0,
    badges: [],
  };

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(freshProfile));
      localStorage.removeItem("makemistakes_active_mission_session");
    } catch (e) {
      console.warn("Failed to reset onboarding profile in localStorage", e);
    }
  }

  return freshProfile;
}
