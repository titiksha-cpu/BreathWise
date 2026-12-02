import {
  AQICategoryName,
  HealthProfileId,
  HealthProfileOption,
  HealthRecommendationResult,
} from '../types/airQuality';
import { AQI_CATEGORIES } from './aqiCalculator';

export const HEALTH_PROFILES: HealthProfileOption[] = [
  {
    id: 'child',
    label: 'Child',
    shortLabel: 'Child',
    description: 'Growing lungs and developing respiratory systems.',
  },
  {
    id: 'elderly',
    label: 'Elderly Person',
    shortLabel: 'Elderly',
    description: 'Older adults who may be more sensitive to air pollution.',
  },
  {
    id: 'asthma',
    label: 'Asthma Patient',
    shortLabel: 'Asthma Patient',
    description: 'People who need additional respiratory protection.',
  },
  {
    id: 'normal',
    label: 'Normal Adult',
    shortLabel: 'Normal Adult',
    description: 'General precautions for otherwise healthy adults.',
  },
];

interface RecommendationEntry {
  primaryAdvice: string;
  actionTips: [string, string, string];
}

const RECOMMENDATION_MATRIX: Record<AQICategoryName, Record<HealthProfileId, RecommendationEntry>> = {
  Good: {
    child: {
      primaryAdvice: 'Air quality is good. Outdoor play and normal activities are generally suitable.',
      actionTips: [
        'Encourage outdoor play, sports, and time in open parks.',
        'Keep windows open to circulate fresh outdoor air indoors.',
        'Keep hydration handy during active daytime play.',
      ],
    },
    elderly: {
      primaryAdvice: 'Air quality is good. You can continue normal outdoor activities.',
      actionTips: [
        'Great conditions for morning or evening walks.',
        'Ventilate living spaces naturally with open windows.',
        'Maintain your regular daily hydration and routine.',
      ],
    },
    asthma: {
      primaryAdvice:
        'Air quality is good. Continue your usual health routine and keep prescribed medication available.',
      actionTips: [
        'Carry your prescribed reliever inhaler as part of your daily habit.',
        'Enjoy gentle to moderate outdoor activity while air remains clear.',
        'Monitor how you feel if winds pick up dust or pollen.',
      ],
    },
    normal: {
      primaryAdvice: 'Great conditions for outdoor activities. Enjoy your day.',
      actionTips: [
        'Ideal window for outdoor runs, cycling, or commuting on foot.',
        'Air out indoor rooms to refresh household air quality.',
        'Check the 24-hour forecast if planning outdoor events later.',
      ],
    },
  },
  Satisfactory: {
    child: {
      primaryAdvice: 'Outdoor activities are generally fine. Monitor for discomfort during prolonged activity.',
      actionTips: [
        'Normal outdoor play is fine; build in short water breaks.',
        'Prefer parks or tree-lined areas away from busy traffic corridors.',
        'Watch for any mild coughing or eye irritation after heavy play.',
      ],
    },
    elderly: {
      primaryAdvice: 'Normal outdoor activities are generally suitable. Take breaks if needed.',
      actionTips: [
        'Pace yourself on longer walks and rest if you feel winded.',
        'Avoid lingering right beside idling traffic or dusty roads.',
        'Keep indoor spaces ventilated during cleaner afternoon hours.',
      ],
    },
    asthma: {
      primaryAdvice: 'Sensitive individuals should monitor symptoms during prolonged outdoor exposure.',
      actionTips: [
        'Keep your prescribed quick-relief inhaler accessible outdoors.',
        'Schedule vigorous workouts during the cleanest forecast hours.',
        'Switch to indoor exercise if you notice chest tightness or wheezing.',
      ],
    },
    normal: {
      primaryAdvice: 'Outdoor activities are generally suitable.',
      actionTips: [
        'Continue regular outdoor routines and exercise.',
        'Choose quieter routes away from heavy vehicular exhaust when possible.',
        'Keep an eye on evening pollution spikes in the hourly forecast.',
      ],
    },
  },
  Moderate: {
    child: {
      primaryAdvice: 'Limit prolonged outdoor play, especially during strenuous activities. Prefer cleaner hours.',
      actionTips: [
        'Shorten high-intensity outdoor sports and move active play indoors if needed.',
        'Plan outdoor time around the cleanest 2-hour window shown below.',
        'Encourage children to wash hands and face after returning indoors.',
      ],
    },
    elderly: {
      primaryAdvice: 'Reduce prolonged outdoor exertion and take breaks when outside.',
      actionTips: [
        'Keep walks shorter and choose calm, low-traffic streets.',
        'Rest indoors if you feel shortness of breath or fatigue.',
        'Close roadside windows during peak traffic hours.',
      ],
    },
    asthma: {
      primaryAdvice:
        'Limit prolonged outdoor exposure and strenuous exercise. Follow your prescribed asthma action plan.',
      actionTips: [
        'Follow your prescribed asthma action plan and keep rescue medication within reach.',
        'Move cardio or strenuous workouts indoors to cleaner air.',
        'Consider wearing a well-fitted N95 mask when travelling through traffic.',
      ],
    },
    normal: {
      primaryAdvice: 'Limit prolonged outdoor exercise. Consider reducing exposure during high-pollution periods.',
      actionTips: [
        'Scale back long outdoor runs or high-intensity training.',
        'Use the 24-hour chart to pick cleaner hours for outdoor errands.',
        'Avoid exercising near congested roads or construction dust.',
      ],
    },
  },
  Poor: {
    child: {
      primaryAdvice: 'Avoid prolonged outdoor activities and outdoor sports. Prefer indoor activities.',
      actionTips: [
        'Replace outdoor sports practice with indoor games or activities.',
        'Keep bedroom and classroom windows closed during peak haze.',
        'Run an indoor air purifier if available and keep children hydrated.',
      ],
    },
    elderly: {
      primaryAdvice: 'Reduce outdoor exposure and avoid strenuous activities outside.',
      actionTips: [
        'Postpone non-essential outdoor errands to cleaner forecast hours.',
        'Stay indoors with windows closed during peak pollution periods.',
        'Monitor breathing comfort and seek medical care if symptoms worsen.',
      ],
    },
    asthma: {
      primaryAdvice:
        'Avoid outdoor exertion. Stay in cleaner indoor air when possible and keep prescribed medication accessible.',
      actionTips: [
        'Stay indoors in filtered or closed-window spaces as much as possible.',
        'Keep prescribed reliever and controller medications immediately accessible.',
        'Use a well-fitted N95/FFP2 mask if stepping outside is unavoidable.',
      ],
    },
    normal: {
      primaryAdvice:
        'Reduce outdoor activities and avoid strenuous exercise. Consider using a well-fitted N95 mask if outdoor exposure is unavoidable.',
      actionTips: [
        'Shift workouts indoors and avoid heavy outdoor exertion.',
        'Wear a well-fitted N95 mask when commuting or spending time outdoors.',
        'Keep indoor air clean by minimizing smoke, incense, or frying fumes.',
      ],
    },
  },
  'Very Poor': {
    child: {
      primaryAdvice: 'Stay indoors as much as possible. Avoid outdoor play and strenuous activity.',
      actionTips: [
        'Keep children indoors with windows and doors sealed against haze.',
        'Cancel outdoor sports and vigorous recess activities.',
        'Use clean indoor air filtration where available and monitor for coughing.',
      ],
    },
    elderly: {
      primaryAdvice: 'Remain indoors where air is cleaner. Avoid unnecessary outdoor exposure.',
      actionTips: [
        'Avoid outdoor walks and reschedule non-urgent errands.',
        'Keep windows shut and use a clean indoor room or air purifier.',
        'Watch for breathlessness, dizziness, or persistent throat irritation.',
      ],
    },
    asthma: {
      primaryAdvice:
        'Stay indoors in cleaner air. Avoid outdoor exertion and follow your prescribed asthma action plan.',
      actionTips: [
        'Strictly avoid outdoor exertion and stay in cleaner indoor air.',
        'Follow your prescribed asthma action plan closely without skipping doses.',
        'Contact your healthcare provider promptly if symptoms escalate.',
      ],
    },
    normal: {
      primaryAdvice:
        'Minimize outdoor exposure. Avoid strenuous outdoor activity and use a well-fitted N95 mask if going outside is unavoidable.',
      actionTips: [
        'Avoid all strenuous outdoor exercise and work indoors where possible.',
        'Wear a snug N95 mask for any essential outdoor travel.',
        'Keep windows closed and use recirculation mode in vehicles.',
      ],
    },
  },
  Severe: {
    child: {
      primaryAdvice: 'Remain indoors in cleaner air. Avoid outdoor activities.',
      actionTips: [
        'Keep children completely indoors and seal gaps around windows.',
        'Avoid outdoor school commutes on foot or open vehicles when possible.',
        'Seek prompt medical attention if breathing difficulty or persistent wheezing occurs.',
      ],
    },
    elderly: {
      primaryAdvice: 'Avoid outdoor exposure as much as possible. Remain in cleaner indoor environments.',
      actionTips: [
        'Stay indoors in the cleanest available room and run air filtration if accessible.',
        'Avoid all outdoor physical exertion and keep emergency contacts handy.',
        'Seek medical help immediately for chest discomfort or shortness of breath.',
      ],
    },
    asthma: {
      primaryAdvice:
        'Avoid outdoor exposure. Stay in cleaner indoor air and follow your asthma action plan. Seek medical help if you experience severe breathing difficulties.',
      actionTips: [
        'Remain indoors in filtered air and strictly follow your asthma action plan.',
        'Keep rescue medication next to you at all times.',
        'Seek urgent medical care immediately if you experience severe breathing difficulties.',
      ],
    },
    normal: {
      primaryAdvice:
        'Avoid outdoor exposure as much as possible. Stay in cleaner indoor air and avoid strenuous activities.',
      actionTips: [
        'Stay indoors with closed windows and avoid outdoor physical activity.',
        'Use a properly sealed N95/FFP2 respirator if an outdoor trip is unavoidable.',
        'Avoid adding indoor pollutants such as candles, smoke, or sprays.',
      ],
    },
  },
};

const SEVERITY_MAP: Record<AQICategoryName, HealthRecommendationResult['severityLevel']> = {
  Good: 'low',
  Satisfactory: 'guarded',
  Moderate: 'elevated',
  Poor: 'high',
  'Very Poor': 'very-high',
  Severe: 'critical',
};

export function getHealthRecommendation(
  categoryName: AQICategoryName,
  profileId: HealthProfileId
): HealthRecommendationResult {
  const categoryInfo = AQI_CATEGORIES.find((c) => c.name === categoryName) ?? AQI_CATEGORIES[0];
  const profileOption = HEALTH_PROFILES.find((p) => p.id === profileId) ?? HEALTH_PROFILES[3];
  const entry = RECOMMENDATION_MATRIX[categoryName][profileId];

  return {
    profile: profileId,
    profileLabel: profileOption.label,
    categoryName,
    primaryAdvice: entry.primaryAdvice,
    actionTips: entry.actionTips,
    severityLevel: SEVERITY_MAP[categoryName],
    accentColor: categoryInfo.color,
    tintBg: categoryInfo.badgeBg,
    borderTint: categoryInfo.borderTint,
  };
}
