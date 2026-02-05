export interface CountryData {
  id: string;
  name: string;
  nameKr?: string;
  population: number; // in millions
  birthRate: number;
  deathRate?: number;
  lifeExpectancy: number;
  continent?: string;
  lat: number;
  lng: number;
  color?: string;
  flag: string;
  isCelestial?: boolean;
  growthRate?: number; // Annual growth rate %
  density?: number; // People per km²
  ageStructure?: {
    youth: number;      // 0-14 years (%)
    working: number;    // 15-64 years (%)
    elderly: number;    // 65+ years (%)
    medianAge?: number;
  };
}

// Special celestial bodies for future colonization
export const celestialBodies: CountryData[] = [
  {
    id: 'mars',
    name: 'Mars Colony',
    nameKr: '화성 식민지',
    flag: '🔴',
    lat: 0,
    lng: 0,
    population: 0.001,
    birthRate: 1.8,
    lifeExpectancy: 65,
    isCelestial: true,
    ageStructure: { youth: 5, working: 90, elderly: 5 }
  },
  {
    id: 'moon',
    name: 'Lunar Base',
    nameKr: '달 기지',
    flag: '🌙',
    lat: 0,
    lng: 0,
    population: 0.0001,
    birthRate: 1.2,
    lifeExpectancy: 70,
    isCelestial: true,
    ageStructure: { youth: 2, working: 95, elderly: 3 }
  }
];

// 2026 World Population Data - UN Population Division & World Bank
// Total: 8.27 billion people
export const worldCountries: CountryData[] = [
  // ============================================
  // ASIA (4.8 billion - 58% of world population)
  // ============================================

  // East Asia
  { id: 'CN', name: 'China', nameKr: '중국', population: 1412.9, birthRate: 1.0, deathRate: 7.4, lifeExpectancy: 78, continent: 'Asia', lat: 39.9042, lng: 116.4074, flag: '🇨🇳', growthRate: -0.22, density: 150, ageStructure: { youth: 16.8, working: 68.0, elderly: 15.2, medianAge: 39.5 } },
  { id: 'JP', name: 'Japan', nameKr: '일본', population: 122.4, birthRate: 0.67, deathRate: 11.1, lifeExpectancy: 85, continent: 'Asia', lat: 35.6762, lng: 139.6503, flag: '🇯🇵', growthRate: -0.55, density: 336, ageStructure: { youth: 11.5, working: 58.5, elderly: 30.0, medianAge: 48.7 } },
  { id: 'KR', name: 'South Korea', nameKr: '대한민국', population: 51.7, birthRate: 0.48, deathRate: 7.3, lifeExpectancy: 85, continent: 'Asia', lat: 37.5665, lng: 126.9780, flag: '🇰🇷', growthRate: -0.28, density: 527, ageStructure: { youth: 11.8, working: 70.2, elderly: 18.0, medianAge: 44.5 } },
  { id: 'KP', name: 'North Korea', nameKr: '북한', population: 26.2, birthRate: 1.8, deathRate: 9.2, lifeExpectancy: 72, continent: 'Asia', lat: 39.0392, lng: 125.7625, flag: '🇰🇵', growthRate: 0.35, density: 217 },
  { id: 'MN', name: 'Mongolia', nameKr: '몽골', population: 3.5, birthRate: 2.7, deathRate: 6.3, lifeExpectancy: 71, continent: 'Asia', lat: 47.9212, lng: 106.9057, flag: '🇲🇳', growthRate: 1.35, density: 2 },
  { id: 'TW', name: 'Taiwan', nameKr: '대만', population: 23.5, birthRate: 0.87, deathRate: 7.8, lifeExpectancy: 81, continent: 'Asia', lat: 25.0330, lng: 121.5654, flag: '🇹🇼', growthRate: -0.18, density: 652 },
  { id: 'HK', name: 'Hong Kong', nameKr: '홍콩', population: 7.5, birthRate: 0.53, deathRate: 7.2, lifeExpectancy: 86, continent: 'Asia', lat: 22.3193, lng: 114.1694, flag: '🇭🇰', growthRate: -0.15, density: 6800 },
  { id: 'MO', name: 'Macao', nameKr: '마카오', population: 0.7, birthRate: 0.89, deathRate: 4.8, lifeExpectancy: 85, continent: 'Asia', lat: 22.1987, lng: 113.5439, flag: '🇲🇴', growthRate: 0.65, density: 21000 },

  // Southeast Asia
  { id: 'ID', name: 'Indonesia', nameKr: '인도네시아', population: 287.9, birthRate: 2.1, deathRate: 6.5, lifeExpectancy: 72, continent: 'Asia', lat: -6.2088, lng: 106.8456, flag: '🇮🇩', growthRate: 0.76, density: 159 },
  { id: 'PH', name: 'Philippines', nameKr: '필리핀', population: 117.7, birthRate: 2.4, deathRate: 5.9, lifeExpectancy: 72, continent: 'Asia', lat: 14.5995, lng: 120.9842, flag: '🇵🇭', growthRate: 1.40, density: 395 },
  { id: 'VN', name: 'Vietnam', nameKr: '베트남', population: 102.2, birthRate: 1.9, deathRate: 5.8, lifeExpectancy: 75, continent: 'Asia', lat: 21.0285, lng: 105.8542, flag: '🇻🇳', growthRate: 0.57, density: 330 },
  { id: 'TH', name: 'Thailand', nameKr: '태국', population: 70.1, birthRate: 1.3, deathRate: 8.3, lifeExpectancy: 78, continent: 'Asia', lat: 13.7563, lng: 100.5018, flag: '🇹🇭', growthRate: 0.15, density: 137 },
  { id: 'MM', name: 'Myanmar', nameKr: '미얀마', population: 54.6, birthRate: 2.1, deathRate: 7.8, lifeExpectancy: 68, continent: 'Asia', lat: 19.7633, lng: 96.0785, flag: '🇲🇲', growthRate: 0.67, density: 83 },
  { id: 'MY', name: 'Malaysia', nameKr: '말레이시아', population: 34.6, birthRate: 1.8, deathRate: 5.3, lifeExpectancy: 76, continent: 'Asia', lat: 3.1390, lng: 101.6869, flag: '🇲🇾', growthRate: 1.04, density: 105 },
  { id: 'SG', name: 'Singapore', nameKr: '싱가포르', population: 6.0, birthRate: 0.97, deathRate: 5.1, lifeExpectancy: 84, continent: 'Asia', lat: 1.3521, lng: 103.8198, flag: '🇸🇬', growthRate: 0.79, density: 8358 },
  { id: 'KH', name: 'Cambodia', nameKr: '캄보디아', population: 17.4, birthRate: 2.3, deathRate: 5.9, lifeExpectancy: 70, continent: 'Asia', lat: 11.5564, lng: 104.9282, flag: '🇰🇭', growthRate: 1.08, density: 99 },
  { id: 'LA', name: 'Laos', nameKr: '라오스', population: 7.7, birthRate: 2.5, deathRate: 6.4, lifeExpectancy: 69, continent: 'Asia', lat: 17.9757, lng: 102.6331, flag: '🇱🇦', growthRate: 1.22, density: 33 },
  { id: 'BN', name: 'Brunei', nameKr: '브루나이', population: 0.45, birthRate: 1.7, deathRate: 3.8, lifeExpectancy: 76, continent: 'Asia', lat: 4.9031, lng: 114.9398, flag: '🇧🇳', growthRate: 0.85, density: 83 },
  { id: 'TL', name: 'Timor-Leste', nameKr: '동티모르', population: 1.4, birthRate: 3.9, deathRate: 5.7, lifeExpectancy: 70, continent: 'Asia', lat: -8.5569, lng: 125.5603, flag: '🇹🇱', growthRate: 1.65, density: 95 },

  // South Asia
  { id: 'IN', name: 'India', nameKr: '인도', population: 1476.6, birthRate: 2.0, deathRate: 7.3, lifeExpectancy: 71, continent: 'Asia', lat: 28.6139, lng: 77.2090, flag: '🇮🇳', growthRate: 0.87, density: 497, ageStructure: { youth: 25.8, working: 67.0, elderly: 7.2, medianAge: 28.7 } },
  { id: 'PK', name: 'Pakistan', nameKr: '파키스탄', population: 259.3, birthRate: 3.3, deathRate: 6.9, lifeExpectancy: 68, continent: 'Asia', lat: 33.6844, lng: 73.0479, flag: '🇵🇰', growthRate: 1.60, density: 336 },
  { id: 'BD', name: 'Bangladesh', nameKr: '방글라데시', population: 177.8, birthRate: 1.9, deathRate: 5.5, lifeExpectancy: 73, continent: 'Asia', lat: 23.8103, lng: 90.4125, flag: '🇧🇩', growthRate: 1.21, density: 1366 },
  { id: 'NP', name: 'Nepal', nameKr: '네팔', population: 30.9, birthRate: 2.0, deathRate: 5.6, lifeExpectancy: 71, continent: 'Asia', lat: 27.7172, lng: 85.3240, flag: '🇳🇵', growthRate: 0.78, density: 224 },
  { id: 'LK', name: 'Sri Lanka', nameKr: '스리랑카', population: 21.9, birthRate: 1.8, deathRate: 6.8, lifeExpectancy: 77, continent: 'Asia', lat: 6.9271, lng: 79.8612, flag: '🇱🇰', growthRate: 0.32, density: 351 },
  { id: 'BT', name: 'Bhutan', nameKr: '부탄', population: 0.8, birthRate: 1.9, deathRate: 6.1, lifeExpectancy: 72, continent: 'Asia', lat: 27.5142, lng: 90.4336, flag: '🇧🇹', growthRate: 0.68, density: 21 },
  { id: 'MV', name: 'Maldives', nameKr: '몰디브', population: 0.53, birthRate: 1.7, deathRate: 3.1, lifeExpectancy: 79, continent: 'Asia', lat: 3.2028, lng: 73.2207, flag: '🇲🇻', growthRate: 0.52, density: 1802 },

  // Central Asia
  { id: 'KZ', name: 'Kazakhstan', nameKr: '카자흐스탄', population: 20.2, birthRate: 2.7, deathRate: 7.1, lifeExpectancy: 74, continent: 'Asia', lat: 51.1694, lng: 71.4491, flag: '🇰🇿', growthRate: 1.12, density: 7 },
  { id: 'UZ', name: 'Uzbekistan', nameKr: '우즈베키스탄', population: 36.0, birthRate: 2.8, deathRate: 5.0, lifeExpectancy: 75, continent: 'Asia', lat: 41.2995, lng: 69.2401, flag: '🇺🇿', growthRate: 1.42, density: 85 },
  { id: 'TM', name: 'Turkmenistan', nameKr: '투르크메니스탄', population: 6.5, birthRate: 2.6, deathRate: 6.1, lifeExpectancy: 71, continent: 'Asia', lat: 37.9601, lng: 58.3261, flag: '🇹🇲', growthRate: 1.18, density: 14 },
  { id: 'TJ', name: 'Tajikistan', nameKr: '타지키스탄', population: 10.3, birthRate: 3.2, deathRate: 5.4, lifeExpectancy: 72, continent: 'Asia', lat: 38.5598, lng: 68.7738, flag: '🇹🇯', growthRate: 1.75, density: 73 },
  { id: 'KG', name: 'Kyrgyzstan', nameKr: '키르기스스탄', population: 7.0, birthRate: 2.9, deathRate: 5.6, lifeExpectancy: 72, continent: 'Asia', lat: 42.8746, lng: 74.5698, flag: '🇰🇬', growthRate: 1.35, density: 36 },
  { id: 'AF', name: 'Afghanistan', nameKr: '아프가니스탄', population: 43.3, birthRate: 4.2, deathRate: 12.4, lifeExpectancy: 65, continent: 'Asia', lat: 34.5553, lng: 69.2075, flag: '🇦🇫', growthRate: 2.28, density: 66 },

  // Western Asia / Middle East
  { id: 'TR', name: 'Turkey', nameKr: '튀르키예', population: 87.9, birthRate: 1.6, deathRate: 5.5, lifeExpectancy: 78, continent: 'Asia', lat: 39.9334, lng: 32.8597, flag: '🇹🇷', growthRate: 0.27, density: 114 },
  { id: 'IR', name: 'Iran', nameKr: '이란', population: 93.2, birthRate: 1.7, deathRate: 5.1, lifeExpectancy: 77, continent: 'Asia', lat: 35.6892, lng: 51.3890, flag: '🇮🇷', growthRate: 0.81, density: 57 },
  { id: 'IQ', name: 'Iraq', nameKr: '이라크', population: 46.0, birthRate: 3.2, deathRate: 4.2, lifeExpectancy: 71, continent: 'Asia', lat: 33.3152, lng: 44.3661, flag: '🇮🇶', growthRate: 2.15, density: 106 },
  { id: 'SA', name: 'Saudi Arabia', nameKr: '사우디아라비아', population: 37.5, birthRate: 2.2, deathRate: 3.4, lifeExpectancy: 76, continent: 'Asia', lat: 24.7136, lng: 46.6753, flag: '🇸🇦', growthRate: 1.56, density: 17 },
  { id: 'YE', name: 'Yemen', nameKr: '예멘', population: 35.0, birthRate: 3.7, deathRate: 5.5, lifeExpectancy: 66, continent: 'Asia', lat: 15.3694, lng: 44.1910, flag: '🇾🇪', growthRate: 2.05, density: 66 },
  { id: 'SY', name: 'Syria', nameKr: '시리아', population: 24.5, birthRate: 2.4, deathRate: 4.5, lifeExpectancy: 73, continent: 'Asia', lat: 33.5138, lng: 36.2765, flag: '🇸🇾', growthRate: 4.25, density: 133 },
  { id: 'JO', name: 'Jordan', nameKr: '요르단', population: 11.5, birthRate: 2.5, deathRate: 3.6, lifeExpectancy: 75, continent: 'Asia', lat: 31.9454, lng: 35.9284, flag: '🇯🇴', growthRate: 0.58, density: 130 },
  { id: 'AE', name: 'UAE', nameKr: '아랍에미리트', population: 10.2, birthRate: 1.4, deathRate: 1.5, lifeExpectancy: 78, continent: 'Asia', lat: 24.4539, lng: 54.3773, flag: '🇦🇪', growthRate: 0.63, density: 123 },
  { id: 'IL', name: 'Israel', nameKr: '이스라엘', population: 9.6, birthRate: 2.9, deathRate: 5.3, lifeExpectancy: 83, continent: 'Asia', lat: 31.7683, lng: 35.2137, flag: '🇮🇱', growthRate: 1.51, density: 438 },
  { id: 'LB', name: 'Lebanon', nameKr: '레바논', population: 5.5, birthRate: 1.7, deathRate: 5.4, lifeExpectancy: 79, continent: 'Asia', lat: 33.8886, lng: 35.4955, flag: '🇱🇧', growthRate: -0.85, density: 541 },
  { id: 'OM', name: 'Oman', nameKr: '오만', population: 4.7, birthRate: 2.5, deathRate: 2.6, lifeExpectancy: 78, continent: 'Asia', lat: 23.5880, lng: 58.3829, flag: '🇴🇲', growthRate: 1.78, density: 15 },
  { id: 'KW', name: 'Kuwait', nameKr: '쿠웨이트', population: 4.4, birthRate: 1.9, deathRate: 2.3, lifeExpectancy: 79, continent: 'Asia', lat: 29.3759, lng: 47.9774, flag: '🇰🇼', growthRate: 0.96, density: 248 },
  { id: 'QA', name: 'Qatar', nameKr: '카타르', population: 2.8, birthRate: 1.8, deathRate: 1.4, lifeExpectancy: 81, continent: 'Asia', lat: 25.2854, lng: 51.5310, flag: '🇶🇦', growthRate: 0.75, density: 248 },
  { id: 'BH', name: 'Bahrain', nameKr: '바레인', population: 1.6, birthRate: 1.8, deathRate: 2.6, lifeExpectancy: 78, continent: 'Asia', lat: 26.0667, lng: 50.5577, flag: '🇧🇭', growthRate: 0.85, density: 2239 },
  { id: 'PS', name: 'Palestine', nameKr: '팔레스타인', population: 5.5, birthRate: 3.4, deathRate: 3.4, lifeExpectancy: 75, continent: 'Asia', lat: 31.9474, lng: 35.2272, flag: '🇵🇸', growthRate: 2.35, density: 920 },

  // Caucasus
  { id: 'GE', name: 'Georgia', nameKr: '조지아', population: 3.7, birthRate: 1.5, deathRate: 13.1, lifeExpectancy: 74, continent: 'Asia', lat: 41.7151, lng: 44.8271, flag: '🇬🇪', growthRate: -0.55, density: 53 },
  { id: 'AM', name: 'Armenia', nameKr: '아르메니아', population: 2.8, birthRate: 1.6, deathRate: 9.5, lifeExpectancy: 76, continent: 'Asia', lat: 40.1792, lng: 44.4991, flag: '🇦🇲', growthRate: -0.35, density: 99 },
  { id: 'AZ', name: 'Azerbaijan', nameKr: '아제르바이잔', population: 10.4, birthRate: 1.7, deathRate: 5.8, lifeExpectancy: 74, continent: 'Asia', lat: 40.4093, lng: 49.8671, flag: '🇦🇿', growthRate: 0.48, density: 126 },
  { id: 'CY', name: 'Cyprus', nameKr: '키프로스', population: 1.3, birthRate: 1.3, deathRate: 7.5, lifeExpectancy: 81, continent: 'Europe', lat: 35.1856, lng: 33.3823, flag: '🇨🇾', growthRate: 0.62, density: 140 },

  // ============================================
  // EUROPE (750 million - 9% of world population)
  // ============================================

  // Western Europe
  { id: 'DE', name: 'Germany', nameKr: '독일', population: 83.6, birthRate: 1.4, deathRate: 11.5, lifeExpectancy: 81, continent: 'Europe', lat: 52.5200, lng: 13.4050, flag: '🇩🇪', growthRate: -0.51, density: 240, ageStructure: { youth: 13.8, working: 63.7, elderly: 22.5, medianAge: 45.9 } },
  { id: 'FR', name: 'France', nameKr: '프랑스', population: 68.4, birthRate: 1.7, deathRate: 9.4, lifeExpectancy: 84, continent: 'Europe', lat: 48.8566, lng: 2.3522, flag: '🇫🇷', growthRate: 0.21, density: 119 },
  { id: 'GB', name: 'United Kingdom', nameKr: '영국', population: 68.3, birthRate: 1.6, deathRate: 9.3, lifeExpectancy: 81, continent: 'Europe', lat: 51.5074, lng: -0.1278, flag: '🇬🇧', growthRate: 0.34, density: 281 },
  { id: 'IT', name: 'Italy', nameKr: '이탈리아', population: 58.9, birthRate: 1.2, deathRate: 11.3, lifeExpectancy: 84, continent: 'Europe', lat: 41.9028, lng: 12.4964, flag: '🇮🇹', growthRate: -0.42, density: 200, ageStructure: { youth: 12.4, working: 63.5, elderly: 24.1, medianAge: 47.2 } },
  { id: 'ES', name: 'Spain', nameKr: '스페인', population: 48.0, birthRate: 1.2, deathRate: 9.5, lifeExpectancy: 84, continent: 'Europe', lat: 40.4168, lng: -3.7038, flag: '🇪🇸', growthRate: 0.08, density: 96 },
  { id: 'NL', name: 'Netherlands', nameKr: '네덜란드', population: 17.9, birthRate: 1.5, deathRate: 9.1, lifeExpectancy: 82, continent: 'Europe', lat: 52.3676, lng: 4.9041, flag: '🇳🇱', growthRate: 0.32, density: 523 },
  { id: 'BE', name: 'Belgium', nameKr: '벨기에', population: 11.7, birthRate: 1.5, deathRate: 10.0, lifeExpectancy: 82, continent: 'Europe', lat: 50.8503, lng: 4.3517, flag: '🇧🇪', growthRate: 0.38, density: 386 },
  { id: 'AT', name: 'Austria', nameKr: '오스트리아', population: 9.1, birthRate: 1.4, deathRate: 9.5, lifeExpectancy: 82, continent: 'Europe', lat: 48.2082, lng: 16.3738, flag: '🇦🇹', growthRate: 0.32, density: 110 },
  { id: 'CH', name: 'Switzerland', nameKr: '스위스', population: 8.9, birthRate: 1.5, deathRate: 8.0, lifeExpectancy: 84, continent: 'Europe', lat: 46.9480, lng: 7.4474, flag: '🇨🇭', growthRate: 0.65, density: 220 },
  { id: 'LU', name: 'Luxembourg', nameKr: '룩셈부르크', population: 0.67, birthRate: 1.4, deathRate: 7.1, lifeExpectancy: 83, continent: 'Europe', lat: 49.6116, lng: 6.1319, flag: '🇱🇺', growthRate: 1.52, density: 259 },
  { id: 'MC', name: 'Monaco', nameKr: '모나코', population: 0.04, birthRate: 1.5, deathRate: 10.8, lifeExpectancy: 87, continent: 'Europe', lat: 43.7384, lng: 7.4246, flag: '🇲🇨', growthRate: 0.45, density: 19347 },
  { id: 'LI', name: 'Liechtenstein', nameKr: '리히텐슈타인', population: 0.04, birthRate: 1.4, deathRate: 7.2, lifeExpectancy: 84, continent: 'Europe', lat: 47.1660, lng: 9.5554, flag: '🇱🇮', growthRate: 0.62, density: 245 },
  { id: 'AD', name: 'Andorra', nameKr: '안도라', population: 0.08, birthRate: 1.2, deathRate: 6.8, lifeExpectancy: 84, continent: 'Europe', lat: 42.5063, lng: 1.5218, flag: '🇦🇩', growthRate: -0.65, density: 179 },
  { id: 'SM', name: 'San Marino', nameKr: '산마리노', population: 0.03, birthRate: 1.3, deathRate: 8.5, lifeExpectancy: 86, continent: 'Europe', lat: 43.9424, lng: 12.4578, flag: '🇸🇲', growthRate: 0.25, density: 563 },
  { id: 'VA', name: 'Vatican City', nameKr: '바티칸', population: 0.0008, birthRate: 0, deathRate: 0, lifeExpectancy: 80, continent: 'Europe', lat: 41.9029, lng: 12.4534, flag: '🇻🇦', growthRate: 0, density: 1818 },

  // Northern Europe
  { id: 'SE', name: 'Sweden', nameKr: '스웨덴', population: 10.6, birthRate: 1.7, deathRate: 9.0, lifeExpectancy: 84, continent: 'Europe', lat: 59.3293, lng: 18.0686, flag: '🇸🇪', growthRate: 0.52, density: 26 },
  { id: 'NO', name: 'Norway', nameKr: '노르웨이', population: 5.5, birthRate: 1.5, deathRate: 7.8, lifeExpectancy: 84, continent: 'Europe', lat: 59.9139, lng: 10.7522, flag: '🇳🇴', growthRate: 0.58, density: 15 },
  { id: 'DK', name: 'Denmark', nameKr: '덴마크', population: 5.9, birthRate: 1.7, deathRate: 9.4, lifeExpectancy: 82, continent: 'Europe', lat: 55.6761, lng: 12.5683, flag: '🇩🇰', growthRate: 0.45, density: 138 },
  { id: 'FI', name: 'Finland', nameKr: '핀란드', population: 5.6, birthRate: 1.3, deathRate: 10.0, lifeExpectancy: 82, continent: 'Europe', lat: 60.1699, lng: 24.9384, flag: '🇫🇮', growthRate: 0.15, density: 18 },
  { id: 'IS', name: 'Iceland', nameKr: '아이슬란드', population: 0.38, birthRate: 1.8, deathRate: 6.5, lifeExpectancy: 83, continent: 'Europe', lat: 64.1466, lng: -21.9426, flag: '🇮🇸', growthRate: 1.85, density: 4 },
  { id: 'IE', name: 'Ireland', nameKr: '아일랜드', population: 5.2, birthRate: 1.7, deathRate: 6.5, lifeExpectancy: 82, continent: 'Europe', lat: 53.3498, lng: -6.2603, flag: '🇮🇪', growthRate: 0.82, density: 74 },
  { id: 'EE', name: 'Estonia', nameKr: '에스토니아', population: 1.4, birthRate: 1.6, deathRate: 12.0, lifeExpectancy: 79, continent: 'Europe', lat: 59.4370, lng: 24.7536, flag: '🇪🇪', growthRate: -0.18, density: 31 },
  { id: 'LV', name: 'Latvia', nameKr: '라트비아', population: 1.9, birthRate: 1.6, deathRate: 14.5, lifeExpectancy: 76, continent: 'Europe', lat: 56.9496, lng: 24.1052, flag: '🇱🇻', growthRate: -0.85, density: 30 },
  { id: 'LT', name: 'Lithuania', nameKr: '리투아니아', population: 2.8, birthRate: 1.5, deathRate: 14.8, lifeExpectancy: 76, continent: 'Europe', lat: 54.6872, lng: 25.2797, flag: '🇱🇹', growthRate: -0.72, density: 44 },

  // Southern Europe
  { id: 'PT', name: 'Portugal', nameKr: '포르투갈', population: 10.4, birthRate: 1.3, deathRate: 11.0, lifeExpectancy: 82, continent: 'Europe', lat: 38.7223, lng: -9.1393, flag: '🇵🇹', growthRate: -0.22, density: 113 },
  { id: 'GR', name: 'Greece', nameKr: '그리스', population: 10.3, birthRate: 1.3, deathRate: 11.6, lifeExpectancy: 82, continent: 'Europe', lat: 37.9838, lng: 23.7275, flag: '🇬🇷', growthRate: -0.48, density: 79 },
  { id: 'HR', name: 'Croatia', nameKr: '크로아티아', population: 3.8, birthRate: 1.4, deathRate: 13.5, lifeExpectancy: 79, continent: 'Europe', lat: 45.8150, lng: 15.9819, flag: '🇭🇷', growthRate: -0.65, density: 68 },
  { id: 'SI', name: 'Slovenia', nameKr: '슬로베니아', population: 2.1, birthRate: 1.6, deathRate: 10.5, lifeExpectancy: 82, continent: 'Europe', lat: 46.0569, lng: 14.5058, flag: '🇸🇮', growthRate: 0.02, density: 105 },
  { id: 'BA', name: 'Bosnia and Herzegovina', nameKr: '보스니아 헤르체고비나', population: 3.2, birthRate: 1.2, deathRate: 11.8, lifeExpectancy: 78, continent: 'Europe', lat: 43.8563, lng: 18.4131, flag: '🇧🇦', growthRate: -0.52, density: 63 },
  { id: 'RS', name: 'Serbia', nameKr: '세르비아', population: 6.6, birthRate: 1.4, deathRate: 14.5, lifeExpectancy: 76, continent: 'Europe', lat: 44.8125, lng: 20.4612, flag: '🇷🇸', growthRate: -0.72, density: 75 },
  { id: 'ME', name: 'Montenegro', nameKr: '몬테네그로', population: 0.62, birthRate: 1.5, deathRate: 10.5, lifeExpectancy: 77, continent: 'Europe', lat: 42.4304, lng: 19.2594, flag: '🇲🇪', growthRate: -0.15, density: 45 },
  { id: 'MK', name: 'North Macedonia', nameKr: '북마케도니아', population: 2.1, birthRate: 1.4, deathRate: 10.8, lifeExpectancy: 76, continent: 'Europe', lat: 41.9981, lng: 21.4254, flag: '🇲🇰', growthRate: -0.28, density: 83 },
  { id: 'AL', name: 'Albania', nameKr: '알바니아', population: 2.8, birthRate: 1.5, deathRate: 7.8, lifeExpectancy: 79, continent: 'Europe', lat: 41.3275, lng: 19.8187, flag: '🇦🇱', growthRate: -0.45, density: 100 },
  { id: 'XK', name: 'Kosovo', nameKr: '코소보', population: 1.8, birthRate: 1.9, deathRate: 6.5, lifeExpectancy: 72, continent: 'Europe', lat: 42.6629, lng: 21.1655, flag: '🇽🇰', growthRate: 0.35, density: 166 },
  { id: 'MT', name: 'Malta', nameKr: '몰타', population: 0.54, birthRate: 1.4, deathRate: 8.2, lifeExpectancy: 84, continent: 'Europe', lat: 35.8997, lng: 14.5147, flag: '🇲🇹', growthRate: 0.82, density: 1686 },

  // Eastern Europe
  { id: 'RU', name: 'Russia', nameKr: '러시아', population: 143.4, birthRate: 1.5, deathRate: 13.0, lifeExpectancy: 73, continent: 'Europe', lat: 55.7558, lng: 37.6173, flag: '🇷🇺', growthRate: -0.42, density: 9 },
  { id: 'UA', name: 'Ukraine', nameKr: '우크라이나', population: 37.0, birthRate: 1.2, deathRate: 15.5, lifeExpectancy: 73, continent: 'Europe', lat: 50.4501, lng: 30.5234, flag: '🇺🇦', growthRate: -1.25, density: 63 },
  { id: 'PL', name: 'Poland', nameKr: '폴란드', population: 36.8, birthRate: 1.3, deathRate: 11.2, lifeExpectancy: 78, continent: 'Europe', lat: 52.2297, lng: 21.0122, flag: '🇵🇱', growthRate: -0.35, density: 120 },
  { id: 'RO', name: 'Romania', nameKr: '루마니아', population: 18.6, birthRate: 1.6, deathRate: 13.8, lifeExpectancy: 76, continent: 'Europe', lat: 44.4268, lng: 26.1025, flag: '🇷🇴', growthRate: -0.65, density: 80 },
  { id: 'CZ', name: 'Czech Republic', nameKr: '체코', population: 10.5, birthRate: 1.7, deathRate: 11.0, lifeExpectancy: 80, continent: 'Europe', lat: 50.0755, lng: 14.4378, flag: '🇨🇿', growthRate: 0.05, density: 137 },
  { id: 'HU', name: 'Hungary', nameKr: '헝가리', population: 9.6, birthRate: 1.5, deathRate: 13.5, lifeExpectancy: 77, continent: 'Europe', lat: 47.4979, lng: 19.0402, flag: '🇭🇺', growthRate: -0.48, density: 106 },
  { id: 'BY', name: 'Belarus', nameKr: '벨라루스', population: 9.1, birthRate: 1.4, deathRate: 13.2, lifeExpectancy: 75, continent: 'Europe', lat: 53.9006, lng: 27.5590, flag: '🇧🇾', growthRate: -0.42, density: 45 },
  { id: 'BG', name: 'Bulgaria', nameKr: '불가리아', population: 6.4, birthRate: 1.5, deathRate: 15.5, lifeExpectancy: 75, continent: 'Europe', lat: 42.6977, lng: 23.3219, flag: '🇧🇬', growthRate: -0.85, density: 59 },
  { id: 'SK', name: 'Slovakia', nameKr: '슬로바키아', population: 5.4, birthRate: 1.5, deathRate: 10.5, lifeExpectancy: 78, continent: 'Europe', lat: 48.1486, lng: 17.1077, flag: '🇸🇰', growthRate: 0.02, density: 113 },
  { id: 'MD', name: 'Moldova', nameKr: '몰도바', population: 2.5, birthRate: 1.3, deathRate: 12.5, lifeExpectancy: 72, continent: 'Europe', lat: 47.0105, lng: 28.8638, flag: '🇲🇩', growthRate: -0.92, density: 76 },

  // ============================================
  // AFRICA (1.5 billion - 18% of world population)
  // ============================================

  // North Africa
  { id: 'EG', name: 'Egypt', nameKr: '이집트', population: 120.1, birthRate: 2.7, deathRate: 5.8, lifeExpectancy: 72, continent: 'Africa', lat: 30.0444, lng: 31.2357, flag: '🇪🇬', growthRate: 1.47, density: 121 },
  { id: 'DZ', name: 'Algeria', nameKr: '알제리', population: 47.4, birthRate: 2.6, deathRate: 4.6, lifeExpectancy: 77, continent: 'Africa', lat: 36.7538, lng: 3.0588, flag: '🇩🇿', growthRate: 1.35, density: 20 },
  { id: 'SD', name: 'Sudan', nameKr: '수단', population: 50.5, birthRate: 4.2, deathRate: 6.8, lifeExpectancy: 66, continent: 'Africa', lat: 15.5007, lng: 32.5599, flag: '🇸🇩', growthRate: 2.48, density: 27 },
  { id: 'MA', name: 'Morocco', nameKr: '모로코', population: 38.0, birthRate: 2.3, deathRate: 5.5, lifeExpectancy: 77, continent: 'Africa', lat: 33.9716, lng: -6.8498, flag: '🇲🇦', growthRate: 0.92, density: 85 },
  { id: 'TN', name: 'Tunisia', nameKr: '튀니지', population: 12.5, birthRate: 2.0, deathRate: 6.8, lifeExpectancy: 77, continent: 'Africa', lat: 36.8065, lng: 10.1815, flag: '🇹🇳', growthRate: 0.78, density: 80 },
  { id: 'LY', name: 'Libya', nameKr: '리비아', population: 7.3, birthRate: 2.2, deathRate: 3.8, lifeExpectancy: 73, continent: 'Africa', lat: 32.8872, lng: 13.1913, flag: '🇱🇾', growthRate: 1.35, density: 4 },

  // West Africa
  { id: 'NG', name: 'Nigeria', nameKr: '나이지리아', population: 242.4, birthRate: 4.6, deathRate: 11.8, lifeExpectancy: 55, continent: 'Africa', lat: 9.0820, lng: 8.6753, flag: '🇳🇬', growthRate: 2.06, density: 266 },
  { id: 'GH', name: 'Ghana', nameKr: '가나', population: 35.5, birthRate: 3.6, deathRate: 6.8, lifeExpectancy: 64, continent: 'Africa', lat: 5.6037, lng: -0.1870, flag: '🇬🇭', growthRate: 1.85, density: 156 },
  { id: 'CI', name: 'Ivory Coast', nameKr: '코트디부아르', population: 31.0, birthRate: 4.2, deathRate: 9.5, lifeExpectancy: 59, continent: 'Africa', lat: 6.8276, lng: -5.2893, flag: '🇨🇮', growthRate: 2.35, density: 96 },
  { id: 'NE', name: 'Niger', nameKr: '니제르', population: 28.0, birthRate: 6.8, deathRate: 10.5, lifeExpectancy: 63, continent: 'Africa', lat: 13.5116, lng: 2.1254, flag: '🇳🇪', growthRate: 3.68, density: 22 },
  { id: 'BF', name: 'Burkina Faso', nameKr: '부르키나파소', population: 24.0, birthRate: 4.8, deathRate: 8.5, lifeExpectancy: 62, continent: 'Africa', lat: 12.3714, lng: -1.5197, flag: '🇧🇫', growthRate: 2.52, density: 88 },
  { id: 'ML', name: 'Mali', nameKr: '말리', population: 24.5, birthRate: 5.5, deathRate: 9.8, lifeExpectancy: 60, continent: 'Africa', lat: 12.6392, lng: -8.0029, flag: '🇲🇱', growthRate: 2.85, density: 20 },
  { id: 'SN', name: 'Senegal', nameKr: '세네갈', population: 18.5, birthRate: 4.2, deathRate: 6.2, lifeExpectancy: 68, continent: 'Africa', lat: 14.6928, lng: -17.4467, flag: '🇸🇳', growthRate: 2.52, density: 96 },
  { id: 'GN', name: 'Guinea', nameKr: '기니', population: 14.5, birthRate: 4.5, deathRate: 9.5, lifeExpectancy: 62, continent: 'Africa', lat: 9.6412, lng: -13.5784, flag: '🇬🇳', growthRate: 2.35, density: 59 },
  { id: 'BJ', name: 'Benin', nameKr: '베냉', population: 14.0, birthRate: 4.8, deathRate: 8.2, lifeExpectancy: 62, continent: 'Africa', lat: 6.4969, lng: 2.6289, flag: '🇧🇯', growthRate: 2.62, density: 124 },
  { id: 'TG', name: 'Togo', nameKr: '토고', population: 9.2, birthRate: 4.2, deathRate: 8.5, lifeExpectancy: 62, continent: 'Africa', lat: 6.1725, lng: 1.2314, flag: '🇹🇬', growthRate: 2.18, density: 169 },
  { id: 'SL', name: 'Sierra Leone', nameKr: '시에라리온', population: 9.0, birthRate: 4.1, deathRate: 12.0, lifeExpectancy: 55, continent: 'Africa', lat: 8.4847, lng: -13.2343, flag: '🇸🇱', growthRate: 1.85, density: 125 },
  { id: 'LR', name: 'Liberia', nameKr: '라이베리아', population: 5.6, birthRate: 4.0, deathRate: 8.8, lifeExpectancy: 65, continent: 'Africa', lat: 6.4281, lng: -9.4295, flag: '🇱🇷', growthRate: 2.05, density: 56 },
  { id: 'MR', name: 'Mauritania', nameKr: '모리타니', population: 5.0, birthRate: 4.2, deathRate: 7.2, lifeExpectancy: 65, continent: 'Africa', lat: 18.0735, lng: -15.9582, flag: '🇲🇷', growthRate: 2.52, density: 5 },
  { id: 'GM', name: 'Gambia', nameKr: '감비아', population: 2.8, birthRate: 4.6, deathRate: 8.5, lifeExpectancy: 63, continent: 'Africa', lat: 13.4549, lng: -16.5790, flag: '🇬🇲', growthRate: 2.35, density: 276 },
  { id: 'GW', name: 'Guinea-Bissau', nameKr: '기니비사우', population: 2.2, birthRate: 4.2, deathRate: 10.5, lifeExpectancy: 60, continent: 'Africa', lat: 11.8037, lng: -15.1804, flag: '🇬🇼', growthRate: 2.12, density: 77 },
  { id: 'CV', name: 'Cape Verde', nameKr: '카보베르데', population: 0.62, birthRate: 2.5, deathRate: 5.5, lifeExpectancy: 73, continent: 'Africa', lat: 14.9330, lng: -23.5133, flag: '🇨🇻', growthRate: 1.05, density: 154 },

  // East Africa
  { id: 'ET', name: 'Ethiopia', nameKr: '에티오피아', population: 138.9, birthRate: 4.0, deathRate: 6.5, lifeExpectancy: 67, continent: 'Africa', lat: 9.1450, lng: 40.4897, flag: '🇪🇹', growthRate: 2.53, density: 139 },
  { id: 'TZ', name: 'Tanzania', nameKr: '탄자니아', population: 72.6, birthRate: 4.6, deathRate: 6.2, lifeExpectancy: 66, continent: 'Africa', lat: -6.3690, lng: 34.8888, flag: '🇹🇿', growthRate: 2.86, density: 82 },
  { id: 'KE', name: 'Kenya', nameKr: '케냐', population: 58.0, birthRate: 3.4, deathRate: 5.5, lifeExpectancy: 67, continent: 'Africa', lat: -1.2921, lng: 36.8219, flag: '🇰🇪', growthRate: 1.95, density: 102 },
  { id: 'UG', name: 'Uganda', nameKr: '우간다', population: 52.0, birthRate: 4.8, deathRate: 5.5, lifeExpectancy: 64, continent: 'Africa', lat: 0.3476, lng: 32.5825, flag: '🇺🇬', growthRate: 2.82, density: 259 },
  { id: 'MZ', name: 'Mozambique', nameKr: '모잠비크', population: 35.0, birthRate: 4.5, deathRate: 9.5, lifeExpectancy: 62, continent: 'Africa', lat: -25.9692, lng: 32.5732, flag: '🇲🇿', growthRate: 2.48, density: 44 },
  { id: 'MG', name: 'Madagascar', nameKr: '마다가스카르', population: 32.0, birthRate: 3.8, deathRate: 6.2, lifeExpectancy: 68, continent: 'Africa', lat: -18.8792, lng: 47.5079, flag: '🇲🇬', growthRate: 2.35, density: 55 },
  { id: 'MW', name: 'Malawi', nameKr: '말라위', population: 21.5, birthRate: 4.1, deathRate: 6.5, lifeExpectancy: 65, continent: 'Africa', lat: -13.2543, lng: 34.3015, flag: '🇲🇼', growthRate: 2.42, density: 228 },
  { id: 'ZM', name: 'Zambia', nameKr: '잠비아', population: 21.0, birthRate: 4.2, deathRate: 7.2, lifeExpectancy: 65, continent: 'Africa', lat: -15.3875, lng: 28.3228, flag: '🇿🇲', growthRate: 2.68, density: 28 },
  { id: 'ZW', name: 'Zimbabwe', nameKr: '짐바브웨', population: 16.5, birthRate: 3.5, deathRate: 8.5, lifeExpectancy: 62, continent: 'Africa', lat: -17.8252, lng: 31.0335, flag: '🇿🇼', growthRate: 1.82, density: 42 },
  { id: 'SO', name: 'Somalia', nameKr: '소말리아', population: 20.0, birthRate: 5.8, deathRate: 11.0, lifeExpectancy: 58, continent: 'Africa', lat: 5.1521, lng: 46.1996, flag: '🇸🇴', growthRate: 3.24, density: 32 },
  { id: 'RW', name: 'Rwanda', nameKr: '르완다', population: 14.5, birthRate: 3.8, deathRate: 5.5, lifeExpectancy: 70, continent: 'Africa', lat: -1.9403, lng: 29.8739, flag: '🇷🇼', growthRate: 2.12, density: 583 },
  { id: 'BI', name: 'Burundi', nameKr: '부룬디', population: 14.0, birthRate: 4.8, deathRate: 8.2, lifeExpectancy: 62, continent: 'Africa', lat: -3.3731, lng: 29.9189, flag: '🇧🇮', growthRate: 2.52, density: 548 },
  { id: 'SS', name: 'South Sudan', nameKr: '남수단', population: 12.5, birthRate: 4.5, deathRate: 10.5, lifeExpectancy: 58, continent: 'Africa', lat: 4.8594, lng: 31.5713, flag: '🇸🇸', growthRate: 1.52, density: 20 },
  { id: 'ER', name: 'Eritrea', nameKr: '에리트레아', population: 3.7, birthRate: 3.5, deathRate: 6.5, lifeExpectancy: 67, continent: 'Africa', lat: 15.1794, lng: 39.7823, flag: '🇪🇷', growthRate: 1.12, density: 37 },
  { id: 'DJ', name: 'Djibouti', nameKr: '지부티', population: 1.2, birthRate: 2.8, deathRate: 7.2, lifeExpectancy: 68, continent: 'Africa', lat: 11.5721, lng: 43.1456, flag: '🇩🇯', growthRate: 1.35, density: 52 },
  { id: 'KM', name: 'Comoros', nameKr: '코모로', population: 1.0, birthRate: 3.8, deathRate: 6.8, lifeExpectancy: 65, continent: 'Africa', lat: -11.6455, lng: 43.3333, flag: '🇰🇲', growthRate: 1.62, density: 538 },
  { id: 'MU', name: 'Mauritius', nameKr: '모리셔스', population: 1.3, birthRate: 1.3, deathRate: 8.5, lifeExpectancy: 75, continent: 'Africa', lat: -20.3484, lng: 57.5522, flag: '🇲🇺', growthRate: 0.12, density: 639 },
  { id: 'SC', name: 'Seychelles', nameKr: '세이셸', population: 0.11, birthRate: 1.8, deathRate: 7.5, lifeExpectancy: 74, continent: 'Africa', lat: -4.6796, lng: 55.4920, flag: '🇸🇨', growthRate: 0.52, density: 242 },

  // Central Africa
  { id: 'CD', name: 'DR Congo', nameKr: '콩고민주공화국', population: 116.5, birthRate: 5.8, deathRate: 9.2, lifeExpectancy: 61, continent: 'Africa', lat: -4.4419, lng: 15.2663, flag: '🇨🇩', growthRate: 3.21, density: 51 },
  { id: 'AO', name: 'Angola', nameKr: '앙골라', population: 38.0, birthRate: 5.2, deathRate: 8.5, lifeExpectancy: 62, continent: 'Africa', lat: -8.8399, lng: 13.2894, flag: '🇦🇴', growthRate: 2.85, density: 30 },
  { id: 'CM', name: 'Cameroon', nameKr: '카메룬', population: 30.5, birthRate: 4.2, deathRate: 9.2, lifeExpectancy: 62, continent: 'Africa', lat: 3.8480, lng: 11.5021, flag: '🇨🇲', growthRate: 2.35, density: 64 },
  { id: 'TD', name: 'Chad', nameKr: '차드', population: 19.5, birthRate: 5.5, deathRate: 12.5, lifeExpectancy: 55, continent: 'Africa', lat: 12.1348, lng: 15.0557, flag: '🇹🇩', growthRate: 2.92, density: 15 },
  { id: 'CG', name: 'Republic of Congo', nameKr: '콩고공화국', population: 6.5, birthRate: 4.2, deathRate: 9.2, lifeExpectancy: 65, continent: 'Africa', lat: -4.2634, lng: 15.2429, flag: '🇨🇬', growthRate: 2.35, density: 19 },
  { id: 'CF', name: 'Central African Republic', nameKr: '중앙아프리카공화국', population: 5.8, birthRate: 5.5, deathRate: 13.5, lifeExpectancy: 54, continent: 'Africa', lat: 4.3947, lng: 18.5582, flag: '🇨🇫', growthRate: 3.28, density: 9 },
  { id: 'GA', name: 'Gabon', nameKr: '가봉', population: 2.5, birthRate: 3.2, deathRate: 7.5, lifeExpectancy: 67, continent: 'Africa', lat: 0.4162, lng: 9.4673, flag: '🇬🇦', growthRate: 2.05, density: 9 },
  { id: 'GQ', name: 'Equatorial Guinea', nameKr: '적도기니', population: 1.8, birthRate: 4.0, deathRate: 8.5, lifeExpectancy: 62, continent: 'Africa', lat: 1.6508, lng: 10.2679, flag: '🇬🇶', growthRate: 2.52, density: 64 },
  { id: 'ST', name: 'São Tomé and Príncipe', nameKr: '상투메프린시페', population: 0.24, birthRate: 3.5, deathRate: 6.2, lifeExpectancy: 71, continent: 'Africa', lat: 0.1864, lng: 6.6131, flag: '🇸🇹', growthRate: 1.72, density: 250 },

  // Southern Africa
  { id: 'ZA', name: 'South Africa', nameKr: '남아프리카공화국', population: 64.0, birthRate: 2.2, deathRate: 9.4, lifeExpectancy: 65, continent: 'Africa', lat: -33.9249, lng: 18.4241, flag: '🇿🇦', growthRate: 0.85, density: 53 },
  { id: 'NA', name: 'Namibia', nameKr: '나미비아', population: 2.8, birthRate: 3.2, deathRate: 7.5, lifeExpectancy: 65, continent: 'Africa', lat: -22.5609, lng: 17.0658, flag: '🇳🇦', growthRate: 1.52, density: 3 },
  { id: 'BW', name: 'Botswana', nameKr: '보츠와나', population: 2.7, birthRate: 2.8, deathRate: 6.8, lifeExpectancy: 70, continent: 'Africa', lat: -24.6282, lng: 25.9231, flag: '🇧🇼', growthRate: 1.42, density: 5 },
  { id: 'LS', name: 'Lesotho', nameKr: '레소토', population: 2.4, birthRate: 3.0, deathRate: 12.5, lifeExpectancy: 55, continent: 'Africa', lat: -29.6100, lng: 28.2336, flag: '🇱🇸', growthRate: 0.68, density: 79 },
  { id: 'SZ', name: 'Eswatini', nameKr: '에스와티니', population: 1.2, birthRate: 3.0, deathRate: 10.5, lifeExpectancy: 60, continent: 'Africa', lat: -26.5225, lng: 31.4659, flag: '🇸🇿', growthRate: 0.92, density: 70 },

  // ============================================
  // AMERICAS (1.05 billion - 13% of world population)
  // ============================================

  // North America
  { id: 'US', name: 'United States', nameKr: '미국', population: 349.0, birthRate: 1.6, deathRate: 8.7, lifeExpectancy: 79, continent: 'Americas', lat: 38.9072, lng: -77.0369, flag: '🇺🇸', growthRate: 0.51, density: 38, ageStructure: { youth: 18.0, working: 64.7, elderly: 17.3, medianAge: 38.5 } },
  { id: 'CA', name: 'Canada', nameKr: '캐나다', population: 40.5, birthRate: 1.4, deathRate: 7.8, lifeExpectancy: 82, continent: 'Americas', lat: 45.4215, lng: -75.6972, flag: '🇨🇦', growthRate: 0.78, density: 4 },
  { id: 'MX', name: 'Mexico', nameKr: '멕시코', population: 133.0, birthRate: 2.0, deathRate: 6.3, lifeExpectancy: 75, continent: 'Americas', lat: 19.4326, lng: -99.1332, flag: '🇲🇽', growthRate: 0.80, density: 68 },

  // Central America
  { id: 'GT', name: 'Guatemala', nameKr: '과테말라', population: 19.5, birthRate: 2.8, deathRate: 4.8, lifeExpectancy: 75, continent: 'Americas', lat: 14.6349, lng: -90.5069, flag: '🇬🇹', growthRate: 1.52, density: 179 },
  { id: 'HN', name: 'Honduras', nameKr: '온두라스', population: 10.8, birthRate: 2.4, deathRate: 4.8, lifeExpectancy: 76, continent: 'Americas', lat: 14.0723, lng: -87.1921, flag: '🇭🇳', growthRate: 1.32, density: 96 },
  { id: 'SV', name: 'El Salvador', nameKr: '엘살바도르', population: 6.4, birthRate: 1.9, deathRate: 7.2, lifeExpectancy: 74, continent: 'Americas', lat: 13.6929, lng: -89.2182, flag: '🇸🇻', growthRate: 0.25, density: 307 },
  { id: 'NI', name: 'Nicaragua', nameKr: '니카라과', population: 7.2, birthRate: 2.3, deathRate: 5.2, lifeExpectancy: 75, continent: 'Americas', lat: 12.1150, lng: -86.2362, flag: '🇳🇮', growthRate: 0.95, density: 60 },
  { id: 'CR', name: 'Costa Rica', nameKr: '코스타리카', population: 5.3, birthRate: 1.5, deathRate: 5.2, lifeExpectancy: 80, continent: 'Americas', lat: 9.9281, lng: -84.0907, flag: '🇨🇷', growthRate: 0.42, density: 104 },
  { id: 'PA', name: 'Panama', nameKr: '파나마', population: 4.5, birthRate: 2.2, deathRate: 5.0, lifeExpectancy: 79, continent: 'Americas', lat: 8.9824, lng: -79.5199, flag: '🇵🇦', growthRate: 1.35, density: 60 },
  { id: 'BZ', name: 'Belize', nameKr: '벨리즈', population: 0.43, birthRate: 2.3, deathRate: 4.5, lifeExpectancy: 75, continent: 'Americas', lat: 17.2510, lng: -88.7590, flag: '🇧🇿', growthRate: 1.52, density: 19 },

  // Caribbean
  { id: 'CU', name: 'Cuba', nameKr: '쿠바', population: 11.1, birthRate: 1.4, deathRate: 9.5, lifeExpectancy: 79, continent: 'Americas', lat: 23.1136, lng: -82.3666, flag: '🇨🇺', growthRate: -0.18, density: 101 },
  { id: 'HT', name: 'Haiti', nameKr: '아이티', population: 12.2, birthRate: 2.8, deathRate: 8.5, lifeExpectancy: 65, continent: 'Americas', lat: 18.9712, lng: -72.2852, flag: '🇭🇹', growthRate: 1.18, density: 441 },
  { id: 'DO', name: 'Dominican Republic', nameKr: '도미니카공화국', population: 11.5, birthRate: 2.2, deathRate: 6.5, lifeExpectancy: 74, continent: 'Americas', lat: 18.4861, lng: -69.9312, flag: '🇩🇴', growthRate: 0.98, density: 238 },
  { id: 'JM', name: 'Jamaica', nameKr: '자메이카', population: 2.8, birthRate: 1.8, deathRate: 7.5, lifeExpectancy: 75, continent: 'Americas', lat: 18.1096, lng: -77.2975, flag: '🇯🇲', growthRate: 0.05, density: 259 },
  { id: 'PR', name: 'Puerto Rico', nameKr: '푸에르토리코', population: 3.2, birthRate: 1.0, deathRate: 10.5, lifeExpectancy: 80, continent: 'Americas', lat: 18.4655, lng: -66.1057, flag: '🇵🇷', growthRate: -0.82, density: 361 },
  { id: 'TT', name: 'Trinidad and Tobago', nameKr: '트리니다드토바고', population: 1.5, birthRate: 1.6, deathRate: 8.2, lifeExpectancy: 74, continent: 'Americas', lat: 10.6918, lng: -61.2225, flag: '🇹🇹', growthRate: 0.25, density: 293 },
  { id: 'BS', name: 'Bahamas', nameKr: '바하마', population: 0.43, birthRate: 1.5, deathRate: 7.2, lifeExpectancy: 76, continent: 'Americas', lat: 25.0343, lng: -77.3963, flag: '🇧🇸', growthRate: 0.75, density: 44 },
  { id: 'BB', name: 'Barbados', nameKr: '바베이도스', population: 0.29, birthRate: 1.3, deathRate: 9.2, lifeExpectancy: 79, continent: 'Americas', lat: 13.1939, lng: -59.5432, flag: '🇧🇧', growthRate: 0.18, density: 674 },
  { id: 'LC', name: 'Saint Lucia', nameKr: '세인트루시아', population: 0.18, birthRate: 1.7, deathRate: 7.8, lifeExpectancy: 77, continent: 'Americas', lat: 13.9094, lng: -60.9789, flag: '🇱🇨', growthRate: 0.35, density: 296 },
  { id: 'GD', name: 'Grenada', nameKr: '그레나다', population: 0.12, birthRate: 1.8, deathRate: 8.2, lifeExpectancy: 75, continent: 'Americas', lat: 12.0561, lng: -61.7488, flag: '🇬🇩', growthRate: 0.32, density: 352 },
  { id: 'VC', name: 'Saint Vincent', nameKr: '세인트빈센트 그레나딘', population: 0.10, birthRate: 1.6, deathRate: 8.5, lifeExpectancy: 73, continent: 'Americas', lat: 13.2528, lng: -61.1971, flag: '🇻🇨', growthRate: -0.15, density: 257 },
  { id: 'AG', name: 'Antigua and Barbuda', nameKr: '앤티가바부다', population: 0.10, birthRate: 1.5, deathRate: 6.8, lifeExpectancy: 78, continent: 'Americas', lat: 17.0608, lng: -61.7964, flag: '🇦🇬', growthRate: 0.72, density: 227 },
  { id: 'DM', name: 'Dominica', nameKr: '도미니카연방', population: 0.07, birthRate: 1.4, deathRate: 8.2, lifeExpectancy: 78, continent: 'Americas', lat: 15.4150, lng: -61.3710, flag: '🇩🇲', growthRate: 0.02, density: 93 },
  { id: 'KN', name: 'Saint Kitts and Nevis', nameKr: '세인트키츠네비스', population: 0.05, birthRate: 1.6, deathRate: 7.5, lifeExpectancy: 77, continent: 'Americas', lat: 17.3578, lng: -62.7830, flag: '🇰🇳', growthRate: 0.58, density: 192 },

  // South America
  { id: 'BR', name: 'Brazil', nameKr: '브라질', population: 213.6, birthRate: 1.6, deathRate: 6.8, lifeExpectancy: 76, continent: 'Americas', lat: -15.7975, lng: -47.8919, flag: '🇧🇷', growthRate: 0.35, density: 26 },
  { id: 'CO', name: 'Colombia', nameKr: '콜롬비아', population: 52.5, birthRate: 1.8, deathRate: 5.8, lifeExpectancy: 77, continent: 'Americas', lat: 4.7110, lng: -74.0721, flag: '🇨🇴', growthRate: 0.52, density: 47 },
  { id: 'AR', name: 'Argentina', nameKr: '아르헨티나', population: 46.5, birthRate: 1.9, deathRate: 7.8, lifeExpectancy: 77, continent: 'Americas', lat: -34.6037, lng: -58.3816, flag: '🇦🇷', growthRate: 0.68, density: 17 },
  { id: 'PE', name: 'Peru', nameKr: '페루', population: 34.5, birthRate: 2.0, deathRate: 5.5, lifeExpectancy: 77, continent: 'Americas', lat: -12.0464, lng: -77.0428, flag: '🇵🇪', growthRate: 0.92, density: 27 },
  { id: 'VE', name: 'Venezuela', nameKr: '베네수엘라', population: 28.5, birthRate: 2.2, deathRate: 6.2, lifeExpectancy: 72, continent: 'Americas', lat: 10.4806, lng: -66.9036, flag: '🇻🇪', growthRate: -0.28, density: 32 },
  { id: 'CL', name: 'Chile', nameKr: '칠레', population: 19.8, birthRate: 1.5, deathRate: 6.2, lifeExpectancy: 80, continent: 'Americas', lat: -33.4489, lng: -70.6693, flag: '🇨🇱', growthRate: 0.52, density: 27 },
  { id: 'EC', name: 'Ecuador', nameKr: '에콰도르', population: 18.5, birthRate: 2.3, deathRate: 5.2, lifeExpectancy: 77, continent: 'Americas', lat: -0.1807, lng: -78.4678, flag: '🇪🇨', growthRate: 1.15, density: 74 },
  { id: 'BO', name: 'Bolivia', nameKr: '볼리비아', population: 12.5, birthRate: 2.6, deathRate: 6.5, lifeExpectancy: 72, continent: 'Americas', lat: -16.4897, lng: -68.1193, flag: '🇧🇴', growthRate: 1.18, density: 12 },
  { id: 'PY', name: 'Paraguay', nameKr: '파라과이', population: 7.4, birthRate: 2.3, deathRate: 5.5, lifeExpectancy: 75, continent: 'Americas', lat: -25.2637, lng: -57.5759, flag: '🇵🇾', growthRate: 1.15, density: 18 },
  { id: 'UY', name: 'Uruguay', nameKr: '우루과이', population: 3.5, birthRate: 1.7, deathRate: 9.5, lifeExpectancy: 78, continent: 'Americas', lat: -34.9011, lng: -56.1645, flag: '🇺🇾', growthRate: 0.25, density: 20 },
  { id: 'GY', name: 'Guyana', nameKr: '가이아나', population: 0.82, birthRate: 2.3, deathRate: 7.8, lifeExpectancy: 70, continent: 'Americas', lat: 6.8013, lng: -58.1551, flag: '🇬🇾', growthRate: 0.52, density: 4 },
  { id: 'SR', name: 'Suriname', nameKr: '수리남', population: 0.62, birthRate: 2.2, deathRate: 7.2, lifeExpectancy: 72, continent: 'Americas', lat: 5.8520, lng: -55.2038, flag: '🇸🇷', growthRate: 0.82, density: 4 },
  { id: 'GF', name: 'French Guiana', nameKr: '프랑스령 기아나', population: 0.32, birthRate: 2.8, deathRate: 3.2, lifeExpectancy: 80, continent: 'Americas', lat: 4.9226, lng: -52.3269, flag: '🇬🇫', growthRate: 2.15, density: 4 },

  // ============================================
  // OCEANIA (47 million - 0.6% of world population)
  // ============================================

  { id: 'AU', name: 'Australia', nameKr: '호주', population: 27.0, birthRate: 1.6, deathRate: 6.7, lifeExpectancy: 84, continent: 'Oceania', lat: -35.2809, lng: 149.1300, flag: '🇦🇺', growthRate: 1.15, density: 4 },
  { id: 'NZ', name: 'New Zealand', nameKr: '뉴질랜드', population: 5.3, birthRate: 1.6, deathRate: 6.9, lifeExpectancy: 82, continent: 'Oceania', lat: -41.2865, lng: 174.7762, flag: '🇳🇿', growthRate: 0.85, density: 20 },
  { id: 'PG', name: 'Papua New Guinea', nameKr: '파푸아뉴기니', population: 11.0, birthRate: 3.5, deathRate: 6.8, lifeExpectancy: 65, continent: 'Oceania', lat: -6.3149, lng: 143.9556, flag: '🇵🇬', growthRate: 1.72, density: 24 },
  { id: 'FJ', name: 'Fiji', nameKr: '피지', population: 0.93, birthRate: 2.3, deathRate: 7.5, lifeExpectancy: 67, continent: 'Oceania', lat: -18.1416, lng: 178.4419, flag: '🇫🇯', growthRate: 0.45, density: 51 },
  { id: 'SB', name: 'Solomon Islands', nameKr: '솔로몬 제도', population: 0.76, birthRate: 3.5, deathRate: 5.2, lifeExpectancy: 73, continent: 'Oceania', lat: -9.4456, lng: 160.0156, flag: '🇸🇧', growthRate: 2.02, density: 27 },
  { id: 'VU', name: 'Vanuatu', nameKr: '바누아투', population: 0.34, birthRate: 3.2, deathRate: 5.5, lifeExpectancy: 71, continent: 'Oceania', lat: -17.7333, lng: 168.3273, flag: '🇻🇺', growthRate: 1.82, density: 28 },
  { id: 'WS', name: 'Samoa', nameKr: '사모아', population: 0.22, birthRate: 3.0, deathRate: 5.8, lifeExpectancy: 74, continent: 'Oceania', lat: -13.8333, lng: -171.7500, flag: '🇼🇸', growthRate: 0.68, density: 78 },
  { id: 'KI', name: 'Kiribati', nameKr: '키리바시', population: 0.13, birthRate: 3.2, deathRate: 6.2, lifeExpectancy: 68, continent: 'Oceania', lat: 1.8709, lng: -157.3630, flag: '🇰🇮', growthRate: 1.35, density: 161 },
  { id: 'TO', name: 'Tonga', nameKr: '통가', population: 0.11, birthRate: 2.8, deathRate: 6.5, lifeExpectancy: 71, continent: 'Oceania', lat: -21.1789, lng: -175.1982, flag: '🇹🇴', growthRate: 0.52, density: 147 },
  { id: 'FM', name: 'Micronesia', nameKr: '미크로네시아', population: 0.11, birthRate: 2.6, deathRate: 6.2, lifeExpectancy: 68, continent: 'Oceania', lat: 6.8874, lng: 158.2150, flag: '🇫🇲', growthRate: 0.42, density: 157 },
  { id: 'PW', name: 'Palau', nameKr: '팔라우', population: 0.02, birthRate: 1.5, deathRate: 8.2, lifeExpectancy: 74, continent: 'Oceania', lat: 7.5150, lng: 134.5825, flag: '🇵🇼', growthRate: 0.35, density: 44 },
  { id: 'MH', name: 'Marshall Islands', nameKr: '마셜 제도', population: 0.04, birthRate: 2.8, deathRate: 5.2, lifeExpectancy: 74, continent: 'Oceania', lat: 7.1315, lng: 171.1845, flag: '🇲🇭', growthRate: -3.28, density: 222 },
  { id: 'NR', name: 'Nauru', nameKr: '나우루', population: 0.01, birthRate: 3.2, deathRate: 6.8, lifeExpectancy: 64, continent: 'Oceania', lat: -0.5228, lng: 166.9315, flag: '🇳🇷', growthRate: 0.42, density: 476 },
  { id: 'TV', name: 'Tuvalu', nameKr: '투발루', population: 0.01, birthRate: 2.8, deathRate: 8.5, lifeExpectancy: 68, continent: 'Oceania', lat: -8.5167, lng: 179.2167, flag: '🇹🇻', growthRate: 0.85, density: 385 },
];

export function getCountryColor(birthRate: number): string {
  if (birthRate < 1.0) return '#FF0000'; // Red - Extreme crisis
  if (birthRate < 1.5) return '#FF4500'; // Orange Red - Severe
  if (birthRate < 2.1) return '#FFA500'; // Orange - Below replacement
  if (birthRate < 3.0) return '#90EE90'; // Light Green - Stable
  return '#00FF00'; // Green - High growth
}

export function getCrisisLevel(birthRate: number): string {
  if (birthRate < 1.0) return 'EXTREME';
  if (birthRate < 1.5) return 'SEVERE';
  if (birthRate < 2.1) return 'CRITICAL';
  if (birthRate < 3.0) return 'STABLE';
  return 'HIGH GROWTH';
}

export function getGrowthStatus(growthRate: number): string {
  if (growthRate < -0.5) return 'DECLINING';
  if (growthRate < 0) return 'SHRINKING';
  if (growthRate < 0.5) return 'SLOW';
  if (growthRate < 1.5) return 'MODERATE';
  if (growthRate < 2.5) return 'FAST';
  return 'RAPID';
}

// Fun facts and statistics
export const demographicFacts = {
  worldPopulation: 8270000000,
  largestCountry: 'India',
  smallestCountry: 'Vatican City',
  fastestGrowing: 'Niger',
  fastestShrinking: 'Ukraine',
  highestLifeExpectancy: 'Monaco (87 years)',
  lowestLifeExpectancy: 'Central African Republic (54 years)',
  highestDensity: 'Monaco (19,347/km²)',
  lowestDensity: 'Mongolia (2/km²)',
  highestBirthRate: 'Niger (6.8)',
  lowestBirthRate: 'South Korea (0.48)',
};
