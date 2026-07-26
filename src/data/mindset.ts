import { BreathingExercise, GroundingStep, StretchRoutine, DailyQuote } from '../types';

export const BREATHING_EXERCISES: BreathingExercise[] = [
  {
    id: 'box',
    name: 'Box Breathing',
    description: 'Navy SEAL technique for deep stress relief, mental focus, and nervous system regulation.',
    benefits: 'Calms fight-or-flight, sharpens attention, restores steady heart rate rhythm.',
    inhale: 4,
    holdIn: 4,
    exhale: 4,
    holdOut: 4,
    color: 'from-teal-500 to-emerald-600'
  },
  {
    id: '478',
    name: '4-7-8 Relaxing Breath',
    description: 'Natural tranquilizer for the nervous system, developed by Dr. Andrew Weil.',
    benefits: 'Relieves anxiety, lowers heart rate, promotes deep relaxation and sleep readiness.',
    inhale: 4,
    holdIn: 7,
    exhale: 8,
    holdOut: 0,
    color: 'from-sky-500 to-indigo-600'
  },
  {
    id: 'coherence',
    name: 'Heart Coherence (5-5)',
    description: 'Resonant frequency breathing to synchronize heart rhythm and autonomic brain state.',
    benefits: 'Balances emotions, reduces cortisol, enhances mental resilience.',
    inhale: 5,
    holdIn: 0,
    exhale: 5,
    holdOut: 0,
    color: 'from-amber-500 to-rose-500'
  },
  {
    id: 'equal',
    name: 'Equal Breathing (Sama Vritti)',
    description: 'Balanced 4-4 rhythm for instant mental grounding and centered presence.',
    benefits: 'Quickly stabilizes wandering thoughts and prepares for deep focus or meditation.',
    inhale: 4,
    holdIn: 0,
    exhale: 4,
    holdOut: 0,
    color: 'from-violet-500 to-purple-600'
  }
];

export const GROUNDING_STEPS: GroundingStep[] = [
  {
    step: 1,
    sense: 'Sight',
    count: 5,
    title: '5 Things You Can See',
    prompt: 'Look around your surroundings. Identify 5 distinct physical objects.',
    example: 'e.g., A plant leaf, shadow pattern, coffee mug texture, window edge, pen'
  },
  {
    step: 2,
    sense: 'Touch',
    count: 4,
    title: '4 Things You Can Feel',
    prompt: 'Bring awareness to physical touch sensations on your body.',
    example: 'e.g., Desk surface beneath palms, clothes on shoulders, feet planted on floor'
  },
  {
    step: 3,
    sense: 'Sound',
    count: 3,
    title: '3 Things You Can Hear',
    prompt: 'Listen closely to ambient acoustic layers around or within the room.',
    example: 'e.g., Soft fan hum, distant bird chirps, gentle rustle of leaves'
  },
  {
    step: 4,
    sense: 'Smell',
    count: 2,
    title: '2 Things You Can Smell',
    prompt: 'Notice subtle scents in your environment or take a slow whiff of air.',
    example: 'e.g., Fresh air, warm tea aroma, wood furniture, clean cotton'
  },
  {
    step: 5,
    sense: 'Taste',
    count: 1,
    title: '1 Thing You Can Taste',
    prompt: 'Notice any lingering flavor or swallow gently to acknowledge present taste.',
    example: 'e.g., Hint of mint, clean water, warm beverage note'
  }
];

export const STRETCH_ROUTINES: StretchRoutine[] = [
  {
    id: 'neck-release',
    title: 'Neck & Upper Trapezius Release',
    targetArea: 'Neck, Jaw, Shoulders',
    durationSeconds: 45,
    instructions: [
      'Sit upright with spine comfortably extended.',
      'Gently drop left ear toward left shoulder without lifting the shoulder.',
      'Rest left hand lightly on right side of head for subtle weight.',
      'Hold for 20 seconds breathing slowly, then switch to the right side.'
    ],
    benefits: 'Relieves tension headaches, jaw clenching, and desk posture stiffness.',
    iconName: 'UserCheck'
  },
  {
    id: 'shoulder-rolls',
    title: 'Chest & Shoulder Decompression',
    targetArea: 'Upper Back, Chest, Rotator Cuff',
    durationSeconds: 40,
    instructions: [
      'Roll shoulders up toward ears, then smoothly backward and down in wide circles.',
      'Perform 5 smooth backwards rotations.',
      'Interlace fingers behind lower back, extend arms gently, and lift chest slightly.',
      'Take 3 deep belly breaths opening your collarbones.'
    ],
    benefits: 'Opens chest tightness caused by slouching over screens.',
    iconName: 'RotateCw'
  },
  {
    id: 'wrist-forearm',
    title: 'Wrist & Forearm Reset',
    targetArea: 'Wrists, Forearms, Fingers',
    durationSeconds: 30,
    instructions: [
      'Extend right arm forward with palm facing up.',
      'Use left hand to gently pull right fingers back toward body.',
      'Hold for 15 seconds, feeling stretch along inner forearm.',
      'Flip palm down and repeat on both arms.'
    ],
    benefits: 'Prevents repetitive strain and relieves typing tension.',
    iconName: 'Hand'
  },
  {
    id: 'eye-palming',
    title: '20-20-20 Visual Rest & Eye Palming',
    targetArea: 'Optic Nerve & Facial Muscles',
    durationSeconds: 60,
    instructions: [
      'Look away from your screen at an object 20 feet away for 20 seconds.',
      'Rub your palms together briskly until they feel warm.',
      'Cup warm palms softly over closed eyes without pressing the eyelids.',
      'Breathe deeply into complete darkness for 30 seconds.'
    ],
    benefits: 'Soothes digital eye strain, reduces eye fatigue and optic stress.',
    iconName: 'Eye'
  }
];

export const DAILY_QUOTES: DailyQuote[] = [
  {
    quote: "You don't have to control your thoughts. You just have to stop letting them control you.",
    author: "Dan Millman",
    category: "Mindfulness"
  },
  {
    quote: "Within you, there is a stillness and a sanctuary to which you can retreat at any time and be yourself.",
    author: "Hermann Hesse",
    category: "Inner Peace"
  },
  {
    quote: "Almost everything will work again if you unplug it for a few minutes, including you.",
    author: "Anne Lamott",
    category: "Rest & Reset"
  },
  {
    quote: "Feelings come and go like clouds in a windy sky. Conscious breathing is my anchor.",
    author: "Thich Nhat Hanh",
    category: "Presence"
  },
  {
    quote: "Peace is the result of re-training your mind to process life as it is, rather than as you think it should be.",
    author: "Wayne Dyer",
    category: "Acceptance"
  },
  {
    quote: "Your calm mind is the ultimate weapon against your challenges. So relax.",
    author: "Bryant McGill",
    category: "Clarity"
  }
];
