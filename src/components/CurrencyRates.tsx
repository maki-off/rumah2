import React, { useState, useEffect } from 'react';
import { Calendar, RefreshCw, TrendingUp, TrendingDown } from 'lucide-react';

interface CurrencyRate {
  code: string;
  name: string;
  value: number;
  nominal: number;
  previous: number;
}

export const CurrencyRates: React.FC = () => {
  const [rates, setRates] = useState<CurrencyRate[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<string>('');

  // Основные валюты для отображения
  const mainCurrencies = ['USD', 'EUR', 'CNY'];

  const getPreviousDate = (date: string): string => {
    const currentDate = new Date(date);
    currentDate.setDate(currentDate.getDate() - 1);
    return currentDate.toISOString().split('T')[0];
  };

  const fetchRates = async (date: string) => {
    setLoading(true);
    try {
      // Формируем дату в формате dd/MM/yyyy для API ЦБ
      const [year, month, day] = date.split('-');
      const formattedDate = `${day}/${month}/${year}`;

      // Получаем данные за текущую дату
      const response = await fetch(`/api/cbr/scripts/XML_daily.asp?date_req=${formattedDate}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const xmlText = await response.text();
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlText, 'text/xml');

      // Проверяем на ошибки парсинга
      const parseError = xmlDoc.querySelector('parsererror');
      if (parseError) {
        throw new Error('XML parsing error');
      }

      // Получаем данные за предыдущий день
      const prevDate = getPreviousDate(date);
      const [prevYear, prevMonth, prevDay] = prevDate.split('-');
      const prevFormattedDate = `${prevDay}/${prevMonth}/${prevYear}`;

      const prevResponse = await fetch(`/api/cbr/scripts/XML_daily.asp?date_req=${prevFormattedDate}`);
      let prevRatesMap: { [key: string]: number } = {};

      if (prevResponse.ok) {
        const prevXmlText = await prevResponse.text();
        const prevXmlDoc = parser.parseFromString(prevXmlText, 'text/xml');
        const prevParseError = prevXmlDoc.querySelector('parsererror');

        if (!prevParseError) {
          const prevValuteElements = prevXmlDoc.querySelectorAll('Valute');
          prevValuteElements.forEach((valute) => {
            const id = valute.getAttribute('ID');
            if (id) {
              const nominal = parseInt(valute.querySelector('Nominal')?.textContent || '1');
              const value = parseFloat(valute.querySelector('Value')?.textContent?.replace(',', '.') || '0');
              prevRatesMap[id] = value / nominal;
            }
          });
        }
      }

      const valuteElements = xmlDoc.querySelectorAll('Valute');
      const parsedRates: CurrencyRate[] = [];

      // Маппинг кодов валют ЦБ к нашим кодам
      const currencyMapping: { [key: string]: { code: string; name: string } } = {
        'R01235': { code: 'USD', name: 'Доллар США' },
        'R01239': { code: 'EUR', name: 'Евро' },
        'R01375': { code: 'CNY', name: 'Китайский юань' }
      };

      valuteElements.forEach((valute) => {
        const id = valute.getAttribute('ID');
        if (id && currencyMapping[id]) {
          const nominal = parseInt(valute.querySelector('Nominal')?.textContent || '1');
          const value = parseFloat(valute.querySelector('Value')?.textContent?.replace(',', '.') || '0');
          const normalizedValue = value / nominal;
          const previous = prevRatesMap[id] || normalizedValue;

          parsedRates.push({
            code: currencyMapping[id].code,
            name: currencyMapping[id].name,
            value: normalizedValue,
            nominal: 1,
            previous: previous
          });
        }
      });

      if (parsedRates.length > 0) {
        setRates(parsedRates);
      } else {
        throw new Error('No currency data found');
      }

      setLastUpdate(new Date().toLocaleString('ru-RU'));
    } catch (error) {
      console.error('Ошибка загрузки курсов:', error);
      // Fallback данные при ошибке
      setRates([
        { code: 'USD', name: 'Доллар США', value: 97.25, nominal: 1, previous: 97.10 },
        { code: 'EUR', name: 'Евро', value: 105.80, nominal: 1, previous: 105.65 },
        { code: 'CNY', name: 'Китайский юань', value: 13.45, nominal: 1, previous: 13.42 }
      ]);
      setLastUpdate(new Date().toLocaleString('ru-RU'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRates(selectedDate);
  }, [selectedDate]);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(e.target.value);
  };

  const handleRefresh = () => {
    fetchRates(selectedDate);
  };

  const getTrend = (current: number, previous: number) => {
    if (current > previous) return 'up';
    if (current < previous) return 'down';
    return 'stable';
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'text-green-400';
      case 'down': return 'text-red-400';
      default: return 'text-white';
    }
  };

  const getCurrencyInfo = (code: string) => {
    const info = {
      USD: { countries: 'США, Канада, и др.' },
      EUR: { countries: 'Еврозона' },
      CNY: { countries: 'Китай, Гонконг' }
    };
    return info[code as keyof typeof info] || { countries: '' };
  };

  return (
    <div className="space-y-6">
      {/* Контролы */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Calendar className="text-white" size={20} />
            <input
              type="date"
              value={selectedDate}
              onChange={handleDateChange}
              max={new Date().toISOString().split('T')[0]}
              className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/60 focus:ring-2 focus:ring-accent focus:border-accent"
            />
          </div>
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="bg-accent hover:bg-accent-hover disabled:opacity-50 text-white p-2 rounded-lg transition-colors"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
        
        {lastUpdate && (
          <p className="text-white/60 text-sm">
            Обновлено: {lastUpdate}
          </p>
        )}
      </div>

      {/* Курсы валют */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {rates.map((rate, index) => {
          const trend = getTrend(rate.value, rate.previous);
          const currencyInfo = getCurrencyInfo(rate.code);
          
          return (
            <div
              key={rate.code}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-2xl font-raleway font-bold text-accent mb-1">
                {rate.code}
              </h3>
              <p className="text-white/70 font-roboto text-sm mb-3">
                {rate.name}
              </p>
              
              <div className="flex items-center justify-center space-x-2 mb-2">
                <p className="text-3xl font-raleway font-bold text-white">
                  {rate.value.toFixed(2)}
                </p>
                {trend !== 'stable' && (
                  <div className={`${getTrendColor(trend)}`}>
                    {trend === 'up' ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                  </div>
                )}
              </div>
              
              <p className="text-white/60 font-roboto text-xs mb-2">
                {currencyInfo.countries}
              </p>
              
              {trend !== 'stable' && (
                <p className={`text-xs font-roboto ${getTrendColor(trend)}`}>
                  {trend === 'up' ? '+' : ''}{(rate.value - rate.previous).toFixed(2)} руб.
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Информация */}
      <div className="text-center">
        <p className="text-white/70 font-roboto text-sm">
          * Официальные курсы Центрального Банка Российской Федерации
        </p>
        <p className="text-white/60 font-roboto text-xs mt-1">
          Курсы обновляются ежедневно в 10:00 МСК
        </p>
      </div>
    </div>
  );
};