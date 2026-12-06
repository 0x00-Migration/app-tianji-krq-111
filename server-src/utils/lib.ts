import path from 'path';

/**
 * Dopame OS port: upstream resolved these against the repository layout
 * (cwd/../..) because the server ran from `src/server`. The packaged app
 * ships its assets next to the backend bundle, so the adapter points
 * TIANJI_ASSETS_DIR at them; the upstream layout stays the fallback.
 */
export const libraryPath = {
  installScript: process.env.TIANJI_ASSETS_DIR
    ? path.join(process.env.TIANJI_ASSETS_DIR, 'install.sh')
    : path.resolve(process.cwd(), '../../scripts/install.sh'),
  geoPath: process.env.TIANJI_ASSETS_DIR
    ? path.join(process.env.TIANJI_ASSETS_DIR, 'geo', 'GeoLite2-City.mmdb')
    : path.resolve(process.cwd(), '../../geo/GeoLite2-City.mmdb'),
};
