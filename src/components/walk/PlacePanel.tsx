import type { WalkPlace } from '../../types/walk';
import { MapLinks } from './MapLinks';

interface PlacePanelProps {
  place: WalkPlace;
}

/** 상세 오른쪽 열의 집결지 패널. 날씨 상태와 상관없이 항상 보인다. */
export function PlacePanel({ place }: PlacePanelProps) {
  return (
    <section className="panel" aria-labelledby="place-title">
      <h2 className="panel__title" id="place-title">집결지</h2>
      <p className="place__name">{place.name}</p>
      <p className="place__addr">{place.address}</p>
      <MapLinks place={place} />
    </section>
  );
}
