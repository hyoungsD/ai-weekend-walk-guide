import type { WeatherState } from '../../hooks/useWeather';
import { formatDateWithWeekday } from '../../utils/date';
import { Icon } from '../common/Icon';
import { WeatherIcon } from './WeatherIcon';

interface WeatherCardProps {
  date: string;
  state: WeatherState;
  onRetry: () => void;
}

function WeatherBody({ state, onRetry }: Omit<WeatherCardProps, 'date'>) {
  switch (state.status) {
    case 'loading':
      return (
        <>
          <div className="skeleton" aria-hidden="true" />
          <p className="weather__msg">날씨 정보를 불러오는 중입니다...</p>
        </>
      );
    case 'error':
      return (
        <>
          <p className="weather__msg">
            <Icon name="alert" />
            날씨 정보를 불러오지 못했습니다.
          </p>
          <button className="btn btn--ghost" type="button" onClick={onRetry}>
            <Icon name="retry" />
            다시 시도
          </button>
        </>
      );
    case 'too-far':
      return (
        <p className="weather__msg">
          <Icon name="calendar" />
          예보 준비 중입니다. 산책일 15일 전부터 확인할 수 있어요.
        </p>
      );
    case 'past':
      return (
        <p className="weather__msg">
          <Icon name="calendar" />
          지난 모임이라 날씨 예보를 보여주지 않아요.
        </p>
      );
    case 'ok': {
      const { data } = state;
      const rain = data.precipitationProbability;
      return (
        <>
          <div className="weather__now">
            <WeatherIcon name={data.icon} />
            <div>
              <p className="weather__label">{data.label}</p>
            </div>
          </div>
          <dl className="weather__stats">
            <div>
              <dt>낮 최고</dt>
              <dd>{data.tempMax}°C</dd>
            </div>
            <div>
              <dt>아침 최저</dt>
              <dd>{data.tempMin}°C</dd>
            </div>
            <div>
              <dt>강수확률</dt>
              {rain === null ? <dd className="is-empty">정보 없음</dd> : <dd>{rain}%</dd>}
            </div>
          </dl>
          <p className="weather__source">
            Open-Meteo 예보 기준이며 실제 날씨와 다를 수 있습니다.
            <br />
            날씨 데이터:{' '}
            <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">
              Open-Meteo.com<span className="visually-hidden"> (새 탭에서 열림)</span>
            </a>
          </p>
        </>
      );
    }
    case 'hidden':
      return null;
  }
}

/** 상세 페이지 날씨 카드. 실패해도 이 카드 안에서만 오류를 보여준다. */
export function WeatherCard({ date, state, onRetry }: WeatherCardProps) {
  if (state.status === 'hidden') return null;
  const isForecast = state.status !== 'past' && state.status !== 'too-far';
  return (
    <section className="panel weather" aria-labelledby="weather-title">
      <div className="weather__head">
        <h2 className="panel__title" id="weather-title">산책 날 날씨</h2>
        <p className="weather__date">
          {formatDateWithWeekday(date)}
          {isForecast && ' 예보'}
        </p>
      </div>
      <div className="weather__body" aria-live="polite">
        <WeatherBody state={state} onRetry={onRetry} />
      </div>
    </section>
  );
}
