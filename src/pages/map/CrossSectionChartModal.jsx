import React from "react";
import {
    ComposedChart,
    Area,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const formatNumber = (value) =>
    Number.isFinite(value) ? value.toLocaleString("vi-VN", { maximumFractionDigits: 2 }) : "-";

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white p-2 border rounded shadow-sm">
            <div className="small text-muted">Khoảng cách: {formatNumber(label)} m</div>
            <div className="fw-semibold">Cao độ: {formatNumber(payload[0]?.value)} m</div>
        </div>
    );
};

// Modal vẽ mặt cắt (trục X: khoảng cách lũy kế từ node đầu - "Station"; trục Y: cao độ z tại mỗi
// node - "Elevation") của 1 feature line 3D đã bấm trên bản đồ.
const CrossSectionChartModal = ({ show, title, profile, onClose }) => {
    if (!show) return null;

    const points = profile?.points || [];
    const hasElevation = profile?.hasElevation && points.length > 0;

    return (
        <div
            className="modal fade show d-block"
            tabIndex="-1"
            style={{ backgroundColor: "rgba(0,0,0,0.5)", position: "fixed", inset: 0 }}
        >
            <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title fw-bold">
                            Biểu đồ mặt cắt địa hình - {title || "Đối tượng"}
                        </h5>
                        <button type="button" className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body">
                        {hasElevation ? (
                            <div style={{ width: "100%", height: 360 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <ComposedChart
                                        data={points}
                                        margin={{ top: 20, right: 24, left: 8, bottom: 8 }}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" stroke="#e9ecef" />
                                        <XAxis
                                            dataKey="station"
                                            type="number"
                                            label={{
                                                value: "Khoảng cách tính từ bờ trái (m)",
                                                position: "insideBottom",
                                                offset: -5,
                                            }}
                                        />
                                        <YAxis
                                            label={{
                                                value: "Cao độ (m)",
                                                angle: -90,
                                                position: "insideLeft",
                                            }}
                                        />
                                        <Tooltip content={<CustomTooltip />} />
                                        <Area
                                            type="linear"
                                            dataKey="elevation"
                                            stroke="#0d6efd"
                                            fill="#7ee8e8"
                                            fillOpacity={0.7}
                                            dot={{ r: 3, fill: "#000" }}
                                        />
                                        <Line
                                            type="linear"
                                            dataKey="elevation"
                                            stroke="#000"
                                            strokeWidth={1}
                                            dot={{ r: 3, fill: "#000" }}
                                            activeDot={{ r: 5 }}
                                        />
                                    </ComposedChart>
                                </ResponsiveContainer>
                                <div className="text-muted small mt-1">
                                    Tổng chiều dài: {formatNumber(profile?.totalLength)} m - {points.length}{" "}
                                    node
                                </div>
                            </div>
                        ) : (
                            <p className="text-muted mb-0">
                                Lớp này chưa có dữ liệu cao độ (z) tại các node nên không vẽ được mặt cắt.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CrossSectionChartModal;
