import L from "leaflet";
import DEMLegendImage from "@assets/DEM.png";

export const layerStyles = {
    DatSXNN_2020: {
        type: "polygon",
        legend: `
            <div style="margin-bottom: 8px;">
                <p style="margin: 0; font-weight: bold; font-size: 1.2em;">Đất sản xuất nông nghiệp 2020</p>
            </div>
            <div style="margin-left: 10px; margin-bottom: 10px; font-size: 1em; max-height: 200px; overflow-y: auto;">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3px; font-size: 0.95em;">
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,252,140);margin-right:3px;border:1px solid #ccc;"></span>Đất chuyên trồng lúa nước</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,252,130);margin-right:3px;border:1px solid #ccc;"></span>Đất trồng lúa</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,210,160);margin-right:3px;border:1px solid #ccc;"></span>Đất trồng cây lâu năm</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(245,255,180);margin-right:3px;border:1px solid #ccc;"></span>Các loại đất nông nghiệp còn lại</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(170,255,255);margin-right:3px;border:1px solid #ccc;"></span>Đất nuôi trồng thủy sản</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(223,240,242);margin-right:3px;border:1px solid #ccc;"></span>Đất làm muối</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(180,255,180);margin-right:3px;border:1px solid #ccc;"></span>Đất rừng sản xuất</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(190,255,30);margin-right:3px;border:1px solid #ccc;"></span>Rừng phòng hộ</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(110,255,100);margin-right:3px;border:1px solid #ccc;"></span>Đất rừng đặc dụng</div>
                </div>
            </div>
        `,
    },
    salinityPoints: {
        type: "point",
        color: "#003366",
        legend: `<div class="d-flex justify-content-center gap-3 mt-2 small">
                            <div class="d-flex align-items-center gap-1">
                                <div
                                    style="width: 12px; height: 12px; background-color: #28a745; border-radius: 2px;">
                                </div>
                                <span>Bình thường</span>
                            </div>
                            <div class="d-flex align-items-center gap-1">
                                <div
                                    style="width: 12px; height: 12px; background-color: #ffc107; border-radius: 2px;">
                                </div>
                                <span>Rủi ro cấp 1</span>
                            </div>
                            <div class="d-flex align-items-center gap-1">
                                <div
                                    style="width: 12px; height: 12px; background-color: #fd7e14; border-radius: 2px;">
                                </div>
                                <span>Rủi ro cấp 2</span>
                            </div>
                            <div class="d-flex align-items-center gap-1">
                                <div
                                    style="width: 12px; height: 12px; background-color: #dc3545; border-radius: 2px;">
                                </div>
                                <span>Rủi ro cấp 3</span>
                            </div>
                        </div>`,
    },
    hydrometStations: { type: "point", color: "#990000" },
    hydrometRainStations: { type: "point", color: "#000000" },
    hydrometMeteorologyStations: { type: "point", color: "#000000" },
    hydrometHydrologyStations: { type: "point", color: "#0d6efd" },
    DiaPhanHuyen: { type: "polygon", color: "#fff" },
    DiaPhanXa: { type: "polygon", color: "#fff" },
    ThuyHe_line: { type: "line", color: "#495cc8" },
    ThuyHe_polygon: { type: "polygon", color: "#3191f8" },
    HienTrangSDD_2020: {
        type: "polygon",
        legend: `
            <div style="margin-bottom: 8px;">
                <p style="margin: 0; font-weight: bold; font-size: 1.2em;">Hiện trạng sử dụng đất 2020</p>
            </div>
            <div style="margin-left: 10px; margin-bottom: 10px; font-size: 1em; max-height: 200px; overflow-y: auto;">
                <div style="display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 3px; font-size: 1em;">
                    <div><span style="display:inline-block;width:10px;height:10px;background:repeating-linear-gradient(90deg, transparent, transparent 2px, #000 2px, #000 3px);margin-right:3px;border:1px solid #000;"></span>BCS</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,80,70);margin-right:3px;border:1px solid #ccc;"></span>CAN</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,210,160);margin-right:3px;border:1px solid #ccc;"></span>CLN</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,100,80);margin-right:3px;border:1px solid #ccc;"></span>CQP</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>DBV</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>DDT</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>DGD</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,50);margin-right:3px;border:1px solid #ccc;"></span>DGT</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>DHT</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>DKH</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>DKV</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>DNL</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(205,170,205);margin-right:3px;border:1px solid #ccc;"></span>DRA</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(170,255,255);margin-right:3px;border:1px solid #ccc;"></span>DTL</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>DTT</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>DVH</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>DYT</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:repeating-linear-gradient(0deg, transparent, transparent 1px, #000 1px, #000 2px), repeating-linear-gradient(90deg, transparent, transparent 1px, #000 1px, #000 2px);margin-right:3px;border:2px solid #000;"></span>LMU</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,252,130);margin-right:3px;border:1px solid #ccc;"></span>LUA</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,252,140);margin-right:3px;border:1px solid #ccc;"></span>LUC</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(180,255,255);margin-right:3px;border:1px solid #ccc;"></span>MNC</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,255,100);margin-right:3px;border:1px solid #ccc;"></span>NNL</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(210,210,210);margin-right:3px;border:1px solid #ccc;"></span>NTD</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(170,255,255);margin-right:3px;border:1px solid #ccc;"></span>NTS</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,160,255);margin-right:3px;border:1px solid #ccc;"></span>ODT</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,208,255);margin-right:3px;border:1px solid #ccc;"></span>ONT</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>PNK</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(110,255,100);margin-right:3px;border:1px solid #ccc;"></span>RDD</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(190,255,30);margin-right:3px;border:1px solid #ccc;"></span>RPH</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(180,255,180);margin-right:3px;border:1px solid #ccc;"></span>RSX</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(250,170,160);margin-right:3px;border:1px solid #ccc;"></span>SKC</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(250,170,160);margin-right:3px;border:1px solid #ccc;"></span>SKK</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(250,170,160);margin-right:3px;border:1px solid #ccc;"></span>SKN</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(160,255,255);margin-right:3px;border:1px solid #ccc;"></span>SON</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(250,170,160);margin-right:3px;border:1px solid #ccc;"></span>TMD</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>TSC</div>
                </div>
            </div>
        `,
    },
    QuyHoachSDD_2030: {
        type: "polygon",
        legend: `
            <div style="margin-bottom: 8px;">
                <p style="margin: 0; font-weight: bold; font-size: 1.2em;">Quy hoạch sử dụng đất 2030</p>
            </div>    
            <div style="margin-left: 10px; margin-bottom: 10px; font-size: 1em; max-height: 200px; overflow-y: auto;">
                <div style="display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 3px; font-size: 1em;">
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,80,70);margin-right:3px;border:1px solid #ccc;"></span>CAN</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,210,160);margin-right:3px;border:1px solid #ccc;"></span>CLN</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,100,80);margin-right:3px;border:1px solid #ccc;"></span>CQP</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,255,254);margin-right:3px;border:1px solid #ccc;"></span>CSD</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>DDT</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>DGD</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,50);margin-right:3px;border:1px solid #ccc;"></span>DGT</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>DHT</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(205,170,205);margin-right:3px;border:1px solid #ccc;"></span>DRA</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(170,255,255);margin-right:3px;border:1px solid #ccc;"></span>DTL</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>DTT</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>DVH</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>DYT</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:repeating-linear-gradient(0deg, transparent, transparent 1px, #000 1px, #000 2px), repeating-linear-gradient(90deg, transparent, transparent 1px, #000 1px, #000 2px);margin-right:3px;border:2px solid #000;"></span>LMU</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,252,130);margin-right:3px;border:1px solid #ccc;"></span>LUA</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,252,140);margin-right:3px;border:1px solid #ccc;"></span>LUC</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,255,100);margin-right:3px;border:1px solid #ccc;"></span>NNL</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(210,210,210);margin-right:3px;border:1px solid #ccc;"></span>NTD</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(170,255,255);margin-right:3px;border:1px solid #ccc;"></span>NTS</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,160,255);margin-right:3px;border:1px solid #ccc;"></span>ODT</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,208,255);margin-right:3px;border:1px solid #ccc;"></span>ONT</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(255,170,160);margin-right:3px;border:1px solid #ccc;"></span>PNL</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(110,255,100);margin-right:3px;border:1px solid #ccc;"></span>RDD</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(190,255,30);margin-right:3px;border:1px solid #ccc;"></span>RPH</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(180,255,180);margin-right:3px;border:1px solid #ccc;"></span>RSX</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(250,170,160);margin-right:3px;border:1px solid #ccc;"></span>SKC</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(250,170,160);margin-right:3px;border:1px solid #ccc;"></span>SKK</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(250,170,160);margin-right:3px;border:1px solid #ccc;"></span>SKN</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(160,255,255);margin-right:3px;border:1px solid #ccc;"></span>SON</div>
                    <div><span style="display:inline-block;width:10px;height:10px;background:rgb(250,170,160);margin-right:3px;border:1px solid #ccc;"></span>TMD</div>
                </div>
            </div>
        `,
    },
    DiemDoCao: { type: "point", color: "#999999" },
    MatCatDiaHinh: { type: "line", color: "#000000" },
    DEM: {
        type: "raster",
        legend: `
            <div>
                <img
                    src="${DEMLegendImage}"
                    alt="Chú thích DEM"
                    style="display:block; max-width: 100%; width: 260px;"
                />
            </div>
        `,
    },
    GiaoThong_line: { type: "line", color: "#C43C39" },
    GiaoThong_polygon: { type: "polygon", color: "#E5B636" },
    // Công trình thủy lợi - Hiện trạng 2023
    CTTL_2023_Cong: { type: "point", color: "#00ad25" },
    CTTL_2023_DeBao_BoBao: { type: "line", color: "#900510" },
    CTTL_2023_KenhMuong: { type: "line", color: "#056632" },
    CTTL_2023_TramBom: { type: "point", color: "#8d2f3e" },
    HoChuaThuongLuu: { type: "point", color: "#0ea5e9" },
    // Công trình thủy lợi - Quy hoạch 2030
    CTTL_2030_Vung_HeThong: { type: "line", color: "#9716c9" },
    CTTL_2030_NongThonMoi: { type: "line", color: "#01ff4d" },
    CTTL_2030_NoiDong: { type: "line", color: "#fff74d" },
    CTTL_2030_VungThuyLoi: { type: "polygon", color: "none" },
    iotStations: {
        type: "point",
        color: "#7c3aed",
        legend: `<div class="d-flex justify-content-center gap-3 mt-2 small">
                            <div class="d-flex align-items-center gap-1">
                                <div
                                    style="width: 12px; height: 12px; background-color: #28a745; border-radius: 2px;">
                                </div>
                                <span>Bình thường</span>
                            </div>
                            <div class="d-flex align-items-center gap-1">
                                <div
                                    style="width: 12px; height: 12px; background-color: #ffc107; border-radius: 2px;">
                                </div>
                                <span>Rủi ro cấp 1</span>
                            </div>
                            <div class="d-flex align-items-center gap-1">
                                <div
                                    style="width: 12px; height: 12px; background-color: #fd7e14; border-radius: 2px;">
                                </div>
                                <span>Rủi ro cấp 2</span>
                            </div>
                            <div class="d-flex align-items-center gap-1">
                                <div
                                    style="width: 12px; height: 12px; background-color: #dc3545; border-radius: 2px;">
                                </div>
                                <span>Rủi ro cấp 3</span>
                            </div>
                        </div>`,
    },
};

export const legendNames = {
    salinityPoints: "Điểm đo mặn",
    hydrometStations: "Trạm khí tượng thủy văn",
    hydrometRainStations: "Điểm đo mưa",
    hydrometMeteorologyStations: "Trạm khí tượng",
    hydrometHydrologyStations: "Trạm thủy văn",
    DiaPhanHuyen: "Địa phận huyện",
    DiaPhanXa: "Địa phận xã",
    ThuyHe_line: "Thủy hệ 1 nét",
    ThuyHe_polygon: "Thủy hệ 2 nét",
    DatSXNN_2020: "Đất sản xuất nông nghiệp 2020",
    HienTrangSDD_2020: "Hiện trạng sử dụng đất 2020",
    QuyHoachSDD_2030: "Quy hoạch sử dụng đất 2030",
    DiemDoCao: "Điểm độ cao (m)",
    MatCatDiaHinh: "Mặt cắt địa hình",
    DEM: "Mô hình độ cao số (m)",
    GiaoThong_line: "Giao thông 1 nét",
    GiaoThong_polygon: "Giao thông 2 nét",
    // Công trình thủy lợi - Hiện trạng 2023
    CTTL_2023_Cong: "Cống",
    CTTL_2023_DeBao_BoBao: "Đê bao, bờ bao",
    CTTL_2023_KenhMuong: "Kênh mương",
    CTTL_2023_TramBom: "Trạm bơm",
    HoChuaThuongLuu: "Hồ chứa thượng lưu",
    // Công trình thủy lợi - Quy hoạch 2030
    CTTL_2030_Vung_HeThong: "Công trình thủy lợi vùng, hệ thống",
    CTTL_2030_NongThonMoi: "Công trình nông thôn mới",
    CTTL_2030_NoiDong: "Công trình thủy lợi nhỏ, nội đồng",
    CTTL_2030_VungThuyLoi: "Vùng thủy lợi",
    iotStations: "Trạm IoT",
};

export const createBaseMaps = () => {
    return {
        "Google Streets": L.tileLayer("https://mt1.google.com/vt/lyrs=m&hl=vi&x={x}&y={y}&z={z}", {
            maxZoom: 20,
            attribution: "© Google",
        }),

        "Google Satellite": L.tileLayer("https://mt1.google.com/vt/lyrs=s&hl=vi&x={x}&y={y}&z={z}", {
            maxZoom: 20,
            attribution: "© Google",
        }),

        "Google Hybrid": L.tileLayer("https://mt1.google.com/vt/lyrs=y&hl=vi&x={x}&y={y}&z={z}", {
            maxZoom: 20,
            attribution: "© Google",
        }),
    };
};

export const createWMSLayer = () => {
    return L.tileLayer.wms("https://xamnhapman.opengis.vn/m/gsrv/xamnhapman_tphcm/wms", {
        layers: `xamnhapman_tphcm:DiaGioiHCM`,
        transparent: true,
        format: "image/png",
        version: "1.1.1",
        info_format: "text/html",
        attribution: "GeoServer",
    });
};

const createCompactRiskLegend = (layerDisplayName, symbolHTML = "") => {
    const riskItems = [
        { color: "#28a745", shortLabel: "Bình thường", title: "Bình thường (< 1‰)" },
        { color: "#ffc107", shortLabel: "Rủi ro cấp 1", title: "Rủi ro cấp 1" },
        { color: "#fd7e14", shortLabel: "Rủi ro cấp 2", title: "Rủi ro cấp 2" },
        { color: "#dc3545", shortLabel: "Rủi ro cấp 3", title: "Rủi ro cấp 3" },
    ];

    return `
        <div class="legend-entry-card">
            <div class="legend-entry-head">
                <span class="legend-entry-title">${symbolHTML}<b>${layerDisplayName}</b></span>
            </div>
            <div class="legend-entry-scale small">
                ${riskItems
                    .map(
                        (item) => `
                            <span class="legend-entry-chip" title="${item.title}">
                                <span class="legend-entry-dot" style="background:${item.color};"></span>
                                ${item.shortLabel}
                            </span>
                        `,
                    )
                    .join("")}
            </div>
        </div>
    `;
};

export const updateLegendVisibility = (overlayLayers) => {
    const legendDiv = document.querySelector(".legend-container");
    const secondaryLegend = document.querySelector(".legend-secondary");

    if (!legendDiv || !secondaryLegend) return;

    legendDiv.style.display = "block";
    secondaryLegend.style.display = "block";
    secondaryLegend.innerHTML = "";

    const hasSalinityLegend =
        Boolean(overlayLayers?.salinityPoints) && Boolean(layerStyles?.salinityPoints?.legend);
    const hasSharedRiskLegend = Boolean(overlayLayers?.salinityPoints) || Boolean(overlayLayers?.iotStations);

    if (hasSharedRiskLegend) {
        const sharedIcons = [
            overlayLayers?.iotStations
                ? `<i class="fa-solid fa-tower-broadcast" style="color: ${layerStyles?.iotStations?.color || "#7c3aed"};"></i><span style="margin-left:5px;">Trạm IoT</span>`
                : "",
            overlayLayers?.salinityPoints
                ? `<i class="fa-solid fa-droplet" style="color: ${layerStyles?.salinityPoints?.color || "#0ea5e9"};"></i><span style="margin-left:5px;">Điểm đo mặn</span>`
                : "",
        ]
            .filter(Boolean)
            .join('<span style="color:#94a3b8;">/</span>');

        secondaryLegend.innerHTML += createCompactRiskLegend(sharedIcons);
    }

    const orderedLayerNames = Object.keys(overlayLayers).sort((a, b) => {
        const priority = {
            iotStations: 0,
            salinityPoints: 1,
        };

        const rankA = priority[a] ?? 100;
        const rankB = priority[b] ?? 100;
        return rankA - rankB;
    });

    orderedLayerNames.forEach((layerName) => {
        const layerInfo = overlayLayers[layerName];
        const style = layerStyles[layerName] || {};
        const { type, color, colors } = style;

        let symbolHTML = "";
        // Skip creating symbol for layers that use custom legend handling
        if (
            layerName !== "QuyHoachSDD_2030" &&
            layerName !== "HienTrangSDD_2020" &&
            layerName !== "DatSXNN_2020" &&
            layerName !== "DEM"
        ) {
            if (layerName === "salinityPoints") {
                symbolHTML = `<i class="fa-solid fa-droplet" style="color: ${color}; margin-right: 5px;"></i>`;
            } else if (layerName === "hydrometStations") {
                symbolHTML = `<span style="display:inline-block;width:10px;height:10px;background:${color};border-radius:50%;margin-right:5px;border:1px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,0.25);"></span>`;
            } else if (layerName === "hydrometRainStations") {
                symbolHTML = `<span style="display:inline-block;width:12px;height:12px;background:${color};border-radius:50%;margin-right:5px;border:2px solid #b3d1ff;box-shadow:0 0 0 1px rgba(0,0,0,0.25);"></span>`;
            } else if (layerName === "hydrometMeteorologyStations") {
                symbolHTML = `<span style="display:inline-block;width:14px;height:14px;background:${color};clip-path:polygon(50% 0%, 0% 100%, 100% 100%);margin-right:5px;border:2px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,0.25);"></span>`;
            } else if (layerName === "hydrometHydrologyStations") {
                symbolHTML = `<span style="display:inline-block;width:14px;height:14px;background:${color};clip-path:polygon(50% 0%, 0% 100%, 100% 100%);transform:rotate(180deg);margin-right:5px;border:2px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,0.25);"></span>`;
            } else if (layerName === "iotStations") {
                symbolHTML = `<i class="fa-solid fa-tower-broadcast" style="color: ${color}; margin-right: 5px;"></i>`;
            } else if (layerName === "HoChuaThuongLuu") {
                symbolHTML = `<i class="fa-solid fa-water" style="color: ${color}; margin-right: 5px;"></i>`;
            } else if (layerName === "DiaPhanHuyen") {
                symbolHTML = `<span style="display:inline-block;width:12px;height:12px;border:2px solid #333;margin-right:5px;"></span>`;
            } else if (layerName === "CTTL_2030_VungThuyLoi") {
                symbolHTML = `<span style="display:inline-block;width:12px;height:12px;border:1px solid #ababab;margin-right:5px;"></span>`;
            } else if (type === "point") {
                symbolHTML = `<span style="display:inline-block;width:10px;height:10px;background:${color};border-radius:50%;margin-right:5px;"></span>`;
            } else if (type === "line") {
                symbolHTML = `<span style="display:inline-block;width:20px;height:3px;background:${color};margin-right:5px;"></span>`;
            } else if (type === "polygon") {
                symbolHTML = `<span style="display:inline-block;width:12px;height:12px;background:${color};border:1px solid #333;margin-right:5px;"></span>`;
            } else if (type === "raster") {
                symbolHTML = `<span style="display:inline-block;width:12px;height:12px;background:linear-gradient(to right, ${colors?.join(", ")});margin-right:5px;"></span>`;
            } else {
                symbolHTML = `<span style="margin-right:5px;">📌</span>`;
            }
        }

        // Get layer name - either from layerInfo.name or legendNames fallback
        const layerDisplayName = layerInfo?.name || legendNames[layerName] || layerName;

        // Handle special cases for layers with custom legends
        if (layerName === "QuyHoachSDD_2030") {
            // QuyHoachSDD_2030: only show detailed legend without symbol
            if (style?.legend) {
                secondaryLegend.innerHTML += `${style.legend}`;
            }
        } else if (layerName === "HienTrangSDD_2020") {
            // HienTrangSDD_2020: only show detailed legend without symbol
            if (style?.legend) {
                secondaryLegend.innerHTML += `${style.legend}`;
            }
        } else if (layerName === "DatSXNN_2020") {
            // DatSXNN_2020: legend riêng đã có sẵn tiêu đề + bảng màu, khỏi lặp lại dòng
            // "biểu tượng + tên lớp" chung ở trên (biểu tượng cũng không có màu nên trông như ô trống).
            if (style?.legend) {
                secondaryLegend.innerHTML += `${style.legend}`;
            }
        } else if (layerName === "salinityPoints" || layerName === "iotStations") {
            return;
        } else if (layerName === "DEM") {
            secondaryLegend.innerHTML += `<p class="m-0 p-0"><b>${layerDisplayName}</b></p>`;
            if (layerInfo?.legend) {
                secondaryLegend.innerHTML += `${layerInfo.legend}`;
            }
        } else {
            // All other layers: show symbol with name and optional detailed legend
            secondaryLegend.innerHTML += `<p class="m-0">${symbolHTML}<b>${layerDisplayName}</b></p>`;

            // Add detailed legend if available
            const shouldHideIotLegend = layerName === "iotStations" && hasSalinityLegend;
            if (style?.legend && !shouldHideIotLegend) {
                secondaryLegend.innerHTML += `${style.legend}`;
            }
        }
    });
};

export const prefixUnitMap = () => ({
    R: { content: "Lượng mưa", donvi: "(mm)" },
    Ttb: { content: "Nhiệt độ không khí trung bình", donvi: "(°C)" },
    Tx: { content: "Nhiệt độ không khí cao nhất", donvi: "(°C)" },
    Tm: { content: "Nhiệt độ không khí thấp nhất", donvi: "(°C)" },
    Htb: { content: "Mực nước trung bình", donvi: "(cm)" },
    Hx: { content: "Mực nước cao nhất", donvi: "(cm)" },
    Hm: { content: "Mực nước thấp nhất", donvi: "(cm)" },
});
