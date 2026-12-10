import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useMapsLibrary,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import { MapPin, ExternalLink, Loader2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface ResolvedLocation {
  lat: number;
  lng: number;
  formattedAddress: string;
}

function isQuotaError(err: unknown): boolean {
  const message = err instanceof Error ? err.message : String(err);
  return (
    message.includes('RESOURCE_EXHAUSTED') ||
    message.includes('429') ||
    message.includes('QuotaExceeded') ||
    message.includes('OVER_QUERY_LIMIT')
  );
}

function AgencyMapInner() {
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [location, setLocation] = useState<ResolvedLocation | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [lookupState, setLookupState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchedRef = useRef(false);

  useEffect(() => {
    if (
      loadingStatus === APILoadingStatus.FAILED ||
      loadingStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      setLookupState('error');
      setErrorMessage('Interactive map service is currently unavailable.');
      return;
    }

    if (!placesLib || fetchedRef.current) return;
    fetchedRef.current = true;
    let cancelled = false;

    const resolveOfficeLocation = async () => {
      try {
        setLookupState('loading');
        let response = await placesLib.Place.searchByText({
          textQuery: BUSINESS_INFO.address,
          fields: ['displayName', 'formattedAddress', 'location'],
          language: 'en',
          region: 'NG',
          maxResultCount: 1,
        });

        if (!response.places || response.places.length === 0) {
          response = await placesLib.Place.searchByText({
            textQuery: 'Nkwelle Ezunaka, Anambra State, Nigeria',
            fields: ['displayName', 'formattedAddress', 'location'],
            language: 'en',
            region: 'NG',
            maxResultCount: 1,
          });
        }

        if (cancelled) return;

        const firstPlace = response.places?.[0];
        if (firstPlace?.location) {
          setLocation({
            lat: firstPlace.location.lat(),
            lng: firstPlace.location.lng(),
            formattedAddress: firstPlace.formattedAddress ?? BUSINESS_INFO.address,
          });
          setLookupState('ready');
        } else {
          setLookupState('error');
          setErrorMessage('Unable to resolve office coordinates at this time.');
        }
      } catch (err) {
        if (cancelled) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupState('error');
        setErrorMessage('Unable to load the interactive map. Use Google Maps directions below.');
      }
    };

    void resolveOfficeLocation();

    return () => {
      cancelled = true;
    };
  }, [placesLib, loadingStatus]);

  if (lookupState === 'loading') {
    return (
      <div className="w-full h-[380px] sm:h-[440px] bg-slate-100 border border-slate-200 flex flex-col items-center justify-center text-slate-600 p-6">
        <Loader2 className="w-7 h-7 animate-spin text-[#0B1B34] mb-3" />
        <p className="text-sm font-medium text-[#0B1B34]">Loading Nkwelle Ezunaka office map…</p>
      </div>
    );
  }

  if (lookupState === 'error' || !location) {
    return (
      <div className="w-full h-[380px] sm:h-[440px] bg-[#0B1B34] text-white border border-slate-200 flex flex-col items-center justify-center text-center p-8">
        <MapPin className="w-9 h-9 text-[#E5C158] mb-3" />
        <h3 className="font-editorial text-2xl font-semibold text-white">
          {BUSINESS_INFO.name}
        </h3>
        <p className="mt-2 text-sm text-slate-300 max-w-md">{BUSINESS_INFO.address}</p>
        {errorMessage && (
          <p className="mt-2 text-xs text-slate-400">{errorMessage}</p>
        )}
        <a
          href={BUSINESS_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#C69736] text-[#0B1B34] hover:bg-[#D4AF37] transition-colors"
        >
          <span>Open Location in Google Maps</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <div className="w-full h-[380px] sm:h-[440px] border border-slate-200 overflow-hidden bg-slate-100">
      <GoogleMap
        defaultCenter={{ lat: location.lat, lng: location.lng }}
        defaultZoom={15}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={{ lat: location.lat, lng: location.lng }}
          title={BUSINESS_INFO.name}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin background="#0B1B34" borderColor="#C69736" glyphColor="#E5C158" />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)} maxWidth={260}>
            <div className="p-1 text-[#1E242B]">
              <p className="font-semibold text-xs text-[#0B1B34]">{BUSINESS_INFO.name}</p>
              <p className="mt-1 text-xs text-slate-600 leading-snug">
                {BUSINESS_INFO.address}
              </p>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#8C6207] hover:underline"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function AgencyMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <div className="w-full h-[380px] sm:h-[440px] bg-[#0B1B34] text-white border border-slate-200 flex flex-col items-center justify-center text-center p-8">
        <MapPin className="w-9 h-9 text-[#E5C158] mb-3" />
        <h3 className="font-editorial text-2xl font-semibold text-white">
          {BUSINESS_INFO.name}
        </h3>
        <p className="mt-2 text-sm text-slate-300 max-w-md">{BUSINESS_INFO.address}</p>
        <a
          href={BUSINESS_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#C69736] text-[#0B1B34] hover:bg-[#D4AF37] transition-colors"
        >
          <span>Open Location in Google Maps</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey} libraries={['places', 'marker']} language="en" region="NG">
      <AgencyMapInner />
    </APIProvider>
  );
}
