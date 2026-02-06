export interface WeatherData {
  location: {
    city: string;
    state: string;
    country: string;
    lat: number;
    lon: number;
  };
  current: {
    temp: number;
    feelsLike: number;
    condition: string;
    icon: string;
    humidity: number;
    windSpeed: number;
    windDirection: string;
    pressure: number;
    visibility: number;
    uv: number;
    dewpoint: number;
    cloudCover: number;
  };
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  alerts: WeatherAlert[];
}

export interface HourlyForecast {
  time: string;
  temp: number;
  condition: string;
  icon: string;
  precipitation: number;
  windSpeed: number;
}

export interface DailyForecast {
  date: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
  precipitation: number;
  windSpeed: number;
  humidity: number;
}

export interface WeatherAlert {
  id: string;
  type: 'warning' | 'watch' | 'advisory';
  title: string;
  description: string;
  severity: 'extreme' | 'severe' | 'moderate' | 'minor';
  issuedAt: string;
  expiresAt: string;
}

export const mockWeatherData: WeatherData = {
  location: {
    city: 'San Francisco',
    state: 'California',
    country: 'USA',
    lat: 37.7749,
    lon: -122.4194,
  },
  current: {
    temp: 62,
    feelsLike: 59,
    condition: 'Partly Cloudy',
    icon: '02d',
    humidity: 65,
    windSpeed: 12,
    windDirection: 'NW',
    pressure: 1013,
    visibility: 10,
    uv: 5,
    dewpoint: 48,
    cloudCover: 40,
  },
  hourly: [
    { time: '12:00 PM', temp: 62, condition: 'Partly Cloudy', icon: '02d', precipitation: 0, windSpeed: 12 },
    { time: '01:00 PM', temp: 63, condition: 'Partly Cloudy', icon: '02d', precipitation: 0, windSpeed: 13 },
    { time: '02:00 PM', temp: 64, condition: 'Sunny', icon: '01d', precipitation: 0, windSpeed: 14 },
    { time: '03:00 PM', temp: 65, condition: 'Sunny', icon: '01d', precipitation: 0, windSpeed: 13 },
    { time: '04:00 PM', temp: 64, condition: 'Partly Cloudy', icon: '02d', precipitation: 0, windSpeed: 12 },
    { time: '05:00 PM', temp: 62, condition: 'Partly Cloudy', icon: '02d', precipitation: 0, windSpeed: 11 },
    { time: '06:00 PM', temp: 60, condition: 'Cloudy', icon: '04d', precipitation: 0, windSpeed: 10 },
    { time: '07:00 PM', temp: 57, condition: 'Cloudy', icon: '04d', precipitation: 0, windSpeed: 9 },
  ],
  daily: [
    {
      date: 'Today',
      high: 66,
      low: 52,
      condition: 'Partly Cloudy',
      icon: '02d',
      precipitation: 10,
      windSpeed: 12,
      humidity: 65,
    },
    {
      date: 'Tomorrow',
      high: 68,
      low: 54,
      condition: 'Sunny',
      icon: '01d',
      precipitation: 0,
      windSpeed: 10,
      humidity: 60,
    },
    {
      date: 'Wed',
      high: 65,
      low: 52,
      condition: 'Light Rain',
      icon: '10d',
      precipitation: 40,
      windSpeed: 15,
      humidity: 75,
    },
    {
      date: 'Thu',
      high: 60,
      low: 48,
      condition: 'Rainy',
      icon: '09d',
      precipitation: 80,
      windSpeed: 20,
      humidity: 85,
    },
    {
      date: 'Fri',
      high: 62,
      low: 50,
      condition: 'Partly Cloudy',
      icon: '02d',
      precipitation: 20,
      windSpeed: 14,
      humidity: 70,
    },
    {
      date: 'Sat',
      high: 70,
      low: 55,
      condition: 'Sunny',
      icon: '01d',
      precipitation: 0,
      windSpeed: 8,
      humidity: 50,
    },
    {
      date: 'Sun',
      high: 72,
      low: 57,
      condition: 'Sunny',
      icon: '01d',
      precipitation: 0,
      windSpeed: 7,
      humidity: 48,
    },
    {
      date: 'Mon',
      high: 71,
      low: 56,
      condition: 'Mostly Sunny',
      icon: '01d',
      precipitation: 5,
      windSpeed: 9,
      humidity: 52,
    },
    {
      date: 'Tue',
      high: 68,
      low: 54,
      condition: 'Partly Cloudy',
      icon: '02d',
      precipitation: 15,
      windSpeed: 11,
      humidity: 65,
    },
    {
      date: 'Wed',
      high: 64,
      low: 51,
      condition: 'Cloudy',
      icon: '04d',
      precipitation: 30,
      windSpeed: 13,
      humidity: 72,
    },
  ],
  alerts: [
    {
      id: '1',
      type: 'advisory',
      title: 'Wind Advisory',
      description: 'A Wind Advisory is currently in effect for the area. Gusty winds may affect travel.',
      severity: 'moderate',
      issuedAt: new Date(Date.now() - 3600000).toISOString(),
      expiresAt: new Date(Date.now() + 7200000).toISOString(),
    },
  ],
};

export const getWeatherIcon = (code: string): string => {
  const iconMap: { [key: string]: string } = {
    '01d': '☀️',
    '01n': '🌙',
    '02d': '⛅',
    '02n': '🌤️',
    '03d': '☁️',
    '03n': '☁️',
    '04d': '☁️',
    '04n': '☁️',
    '09d': '🌧️',
    '09n': '🌧️',
    '10d': '🌦️',
    '10n': '🌧️',
    '11d': '⛈️',
    '11n': '⛈️',
    '13d': '❄️',
    '13n': '❄️',
    '50d': '🌫️',
    '50n': '🌫️',
  };
  return iconMap[code] || '🌤️';
};
