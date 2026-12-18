// Suy ra "mặt cắt" (station = khoảng cách lũy kế, elevation = cao độ z) từ geometry 3D (x, y, z tại
// mỗi node) của 1 feature line (LineString/MultiLineString) trả về bởi GetFeatureInfo.

// Khoảng cách haversine (m) giữa 2 điểm kinh/vĩ độ (geometry GetFeatureInfo luôn ở EPSG:4326).
const haversineDistance = ([lng1, lat1], [lng2, lat2]) => {
    const R = 6371000;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
        Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.asin(Math.min(1, Math.sqrt(a)));
};

// Trả về đường (mảng coordinates) dài nhất trong 1 feature LineString/MultiLineString.
const getMainLineCoordinates = (geometry) => {
    if (!geometry) return null;
    if (geometry.type === "LineString") return geometry.coordinates;
    if (geometry.type === "MultiLineString") {
        return [...geometry.coordinates].sort((a, b) => b.length - a.length)[0] || null;
    }
    return null;
};

// -> { points: [{ station, elevation }], hasElevation, totalLength } hoặc null nếu không phải
// feature dạng line.
export const buildCrossSectionProfile = (feature) => {
    const coordinates = getMainLineCoordinates(feature?.geometry);
    if (!Array.isArray(coordinates) || coordinates.length < 2) return null;

    const hasElevation = coordinates.every(
        (coord) => Array.isArray(coord) && coord.length >= 3 && Number.isFinite(coord[2]),
    );

    let station = 0;
    const points = coordinates.map((coord, index) => {
        if (index > 0) station += haversineDistance(coordinates[index - 1], coord);
        return {
            station: Math.round(station * 100) / 100,
            elevation: hasElevation ? coord[2] : null,
        };
    });

    return { points, hasElevation, totalLength: station };
};

// GetFeatureInfo (WMS) có thể trả về geometry đã bị đơn giản hoá/giảm độ chính xác theo tỉ lệ bản đồ
// hiện tại và không giữ toạ độ Z. Để vẽ mặt cắt cần geometry gốc đầy đủ (x, y, z) của feature, nên
// phải truy vấn lại qua WFS GetFeature bằng featureId (vd "MatCatDiaHinh.520") lấy từ GetFeatureInfo.
export const fetchFullResolutionFeature = async (wmsUrl, layerName, featureId) => {
    const wfsUrl = String(wmsUrl).replace(/\/wms\/?$/i, "/wfs");
    const params = new URLSearchParams({
        service: "WFS",
        version: "2.0.0",
        request: "GetFeature",
        typeNames: `xamnhapman_tphcm:${layerName}`,
        featureID: featureId,
        outputFormat: "application/json",
    });

    const response = await fetch(`${wfsUrl}?${params.toString()}`);
    const data = await response.json();
    return data?.features?.[0] || null;
};
