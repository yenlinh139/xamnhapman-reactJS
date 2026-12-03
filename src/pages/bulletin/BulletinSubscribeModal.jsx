import React, { useEffect, useState } from "react";
import axiosInstance from "@config/axios-config";
import { ToastCommon } from "@components/ToastCommon";
import { TOAST } from "@common/constants";

const GROUPS = [
    { key: "salinity", label: "Điểm đo mặn" },
    { key: "iot", label: "Trạm IoT" },
    { key: "huyen", label: "Đơn vị hành chính cấp huyện" },
];

const EMPTY_SELECTION = { salinity: [], iot: [], huyen: [] };
const EMPTY_EMAIL_SETTINGS = { emailEnabled: false, notifyEmail: "", accountEmail: "" };

const BulletinSubscribeModal = ({ show, onClose, onSaved }) => {
    const [options, setOptions] = useState(null);
    const [selected, setSelected] = useState(EMPTY_SELECTION);
    const [emailSettings, setEmailSettings] = useState(EMPTY_EMAIL_SETTINGS);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (!show) return undefined;
        let cancelled = false;
        setLoading(true);
        Promise.all([axiosInstance.get("/bulletin/options"), axiosInstance.get("/bulletin/subscriptions")])
            .then(([optionsResponse, subscriptionsResponse]) => {
                if (cancelled) return;
                const { emailEnabled, notifyEmail, accountEmail, ...selection } = subscriptionsResponse.data;
                setOptions(optionsResponse.data);
                setSelected({ ...EMPTY_SELECTION, ...selection });
                setEmailSettings({
                    emailEnabled: emailEnabled === true,
                    notifyEmail: notifyEmail || accountEmail || "",
                    accountEmail: accountEmail || "",
                });
            })
            .catch((error) => {
                console.error("Lỗi tải thông tin đăng ký bản tin:", error);
                if (!cancelled) ToastCommon(TOAST.ERROR, "Không tải được danh sách khu vực");
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });
        return () => {
            cancelled = true;
        };
    }, [show]);

    if (!show) return null;

    const toggle = (group, code) =>
        setSelected((current) => ({
            ...current,
            [group]: current[group].includes(code)
                ? current[group].filter((item) => item !== code)
                : [...current[group], code],
        }));

    const selectAll = (group) =>
        setSelected((current) => ({
            ...current,
            [group]: options[group].map((option) => option.code),
        }));

    const deselectAll = (group) => setSelected((current) => ({ ...current, [group]: [] }));

    const totalSelected = GROUPS.reduce((sum, group) => sum + selected[group.key].length, 0);

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (
            emailSettings.emailEnabled &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailSettings.notifyEmail.trim())
        ) {
            ToastCommon(TOAST.ERROR, "Vui lòng nhập email hợp lệ hoặc tắt nhận thông báo qua Email");
            return;
        }
        setSaving(true);
        try {
            const { data } = await axiosInstance.put("/bulletin/subscriptions", {
                ...selected,
                emailEnabled: emailSettings.emailEnabled,
                notifyEmail: emailSettings.notifyEmail.trim(),
            });
            ToastCommon(TOAST.SUCCESS, data?.message || "Đăng ký nhận bản tin thành công");
            onSaved?.(data?.subscriptions || selected);
            onClose();
        } catch (error) {
            console.error("Lỗi lưu đăng ký bản tin:", error);
            ToastCommon(TOAST.ERROR, "Không lưu được đăng ký, vui lòng thử lại");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                <form className="modal-content" onSubmit={handleSubmit}>
                    <div className="modal-header">
                        <h5 className="modal-title fw-bold">
                            Đăng kí nhận bản tin dự báo, cảnh báo xâm nhập mặn
                        </h5>
                        <button type="button" className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body">
                        {loading || !options ? (
                            <div className="text-center py-4">
                                <div className="spinner-border text-primary" role="status">
                                    <span className="visually-hidden">Đang tải...</span>
                                </div>
                            </div>
                        ) : (
                            <>
                                <p className="text-muted small">
                                    Chọn Điểm đo mặn, Trạm IoT hoặc Quận/Huyện để theo dõi. Các mục đã đăng kí
                                    trước đó được đánh dấu sẵn.
                                </p>

                                <div className="border rounded p-3 mb-3 bg-light-subtle">
                                    <div className="fw-bold mb-2">Nhận bản tin qua Email</div>
                                    <div className="form-check form-switch mb-2">
                                        <input
                                            id="bulletin-email-enabled"
                                            className="form-check-input"
                                            type="checkbox"
                                            checked={emailSettings.emailEnabled}
                                            onChange={(event) =>
                                                setEmailSettings((current) => ({
                                                    ...current,
                                                    emailEnabled: event.target.checked,
                                                }))
                                            }
                                        />
                                        <label className="form-check-label" htmlFor="bulletin-email-enabled">
                                            {emailSettings.emailEnabled
                                                ? "Tắt gửi thông báo qua Email"
                                                : "Bật gửi thông báo qua Email"}
                                        </label>
                                    </div>
                                    <input
                                        type="email"
                                        className="form-control mb-2"
                                        placeholder="Nhập email nhận thông báo"
                                        value={emailSettings.notifyEmail}
                                        disabled={!emailSettings.emailEnabled}
                                        onChange={(event) =>
                                            setEmailSettings((current) => ({
                                                ...current,
                                                notifyEmail: event.target.value,
                                            }))
                                        }
                                    />
                                    <ul className="text-muted small mb-0 ps-3">
                                        <li>
                                            <strong>Cảnh báo:</strong> Gửi email khi điểm đo/trạm IoT có mức
                                            rủi ro từ <strong>cấp 1 trở lên</strong>.
                                        </li>
                                        <li>
                                            <strong>Dự báo:</strong> Gửi email ngay khi có bản tin dự báo mới,
                                            bất kể mức rủi ro.
                                        </li>
                                    </ul>
                                </div>

                                {GROUPS.map((group) => (
                                    <fieldset key={group.key} className="mb-3">
                                        <legend className="fs-6 fw-bold mb-2 d-flex align-items-center flex-wrap gap-2">
                                            <span>
                                                {group.label}{" "}
                                                <span className="text-muted fw-normal small">
                                                    ({selected[group.key].length}/{options[group.key].length})
                                                </span>
                                            </span>
                                            <button
                                                type="button"
                                                className="btn btn-link btn-sm p-0 fw-normal"
                                                onClick={() => selectAll(group.key)}
                                                disabled={
                                                    selected[group.key].length === options[group.key].length
                                                }
                                            >
                                                Chọn tất cả
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-link btn-sm p-0 fw-normal text-danger"
                                                onClick={() => deselectAll(group.key)}
                                                disabled={selected[group.key].length === 0}
                                            >
                                                Bỏ chọn tất cả
                                            </button>
                                        </legend>
                                        <div className="row g-2">
                                            {options[group.key].map((option) => {
                                                const inputId = `bulletin-${group.key}-${option.code}`;
                                                return (
                                                    <div
                                                        className="col-12 col-sm-6 col-lg-4"
                                                        key={option.code}
                                                    >
                                                        <div className="form-check">
                                                            <input
                                                                id={inputId}
                                                                type="checkbox"
                                                                className="form-check-input"
                                                                checked={selected[group.key].includes(
                                                                    option.code,
                                                                )}
                                                                onChange={() =>
                                                                    toggle(group.key, option.code)
                                                                }
                                                            />
                                                            <label
                                                                className="form-check-label"
                                                                htmlFor={inputId}
                                                            >
                                                                {option.name}
                                                            </label>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </fieldset>
                                ))}
                            </>
                        )}
                    </div>
                    <div className="modal-footer">
                        <span className="text-muted small me-auto">Đã chọn {totalSelected} khu vực</span>
                        <button type="button" className="btn btn-outline-secondary" onClick={onClose}>
                            Đóng
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading || saving || !options}
                        >
                            {saving ? "Đang gửi..." : "Gửi"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BulletinSubscribeModal;
