import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { validateEmail } from "@common/validate";
import {
    INVALID_EMAIL,
    PASSWORD_NOT_MATCH,
    REQUIRE_EMAIL,
    REQUIRE_NAME,
    REQUIRE_PASSWORD,
} from "@common/messageError";
import { createUser } from "@stores/actions/userActions";

const initErrorMessages = {
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
};

function CreateUserModal() {
    const email = useRef(null);
    const name = useRef(null);
    const phone = useRef(null);
    const role = useRef(null);
    const password = useRef(null);
    const confirmPassword = useRef(null);

    const [errorMessages, setErrorMessages] = useState(initErrorMessages);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const dispatch = useDispatch();

    const handleOnSubmit = () => {
        if (!name.current.value || name.current.value.length === 0) {
            setErrorMessages({ name: REQUIRE_NAME });
            return;
        }

        if (!email.current.value || email.current.value.length === 0) {
            setErrorMessages({ email: REQUIRE_EMAIL });
            return;
        }

        if (!validateEmail(email.current.value)) {
            setErrorMessages({ email: INVALID_EMAIL });
            return;
        }

        if (!password.current.value || password.current.value.length === 0) {
            setErrorMessages({ password: REQUIRE_PASSWORD });
            return;
        }

        if (confirmPassword.current.value !== password.current.value) {
            setErrorMessages({ confirmPassword: PASSWORD_NOT_MATCH });
            return;
        }

        dispatch(
            createUser({
                name: name.current.value,
                email: email.current.value,
                phone: phone.current.value,
                password: password.current.value,
                confirmPassword: confirmPassword.current.value,
                role: parseInt(role.current.value) || 0,
            }),
        );

        setErrorMessages(initErrorMessages);
    };

    return (
        <div className="modal fade" id="modalCreateUser">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h4 className="modal-title">Tạo người dùng</h4>
                        <button
                            id="close-create-user-btn"
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                        ></button>
                    </div>

                    <div className="modal-body">
                        <form>
                            <div className="mb-3">
                                <label className="form-label required">Họ và tên</label>
                                <input
                                    type="text"
                                    className={`form-control ${errorMessages.name?.length > 0 ? "is-invalid" : ""}`}
                                    ref={name}
                                    placeholder="Nhập họ và tên"
                                    autoComplete="name"
                                />
                                <span className="invalid-feedback">{errorMessages.name}</span>
                            </div>
                            <div className="mb-3">
                                <label className="form-label required">Email</label>
                                <input
                                    type="text"
                                    className={`form-control ${errorMessages.email?.length > 0 ? "is-invalid" : ""}`}
                                    ref={email}
                                    placeholder="Nhập email"
                                    autoComplete="email"
                                />
                                <span className="invalid-feedback">{errorMessages.email}</span>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Số điện thoại</label>
                                <input
                                    type="tel"
                                    className={`form-control ${errorMessages.phone?.length > 0 ? "is-invalid" : ""}`}
                                    ref={phone}
                                    placeholder="Nhập số điện thoại"
                                    autoComplete="tel"
                                />
                                <span className="invalid-feedback">{errorMessages.phone}</span>
                            </div>
                            <div className="mb-3">
                                <label className="form-label required">Vai trò</label>
                                <select className="form-select" ref={role} defaultValue="2">
                                    <option value="2">Khách</option>
                                    <option value="1">Kĩ thuật viên</option>
                                    <option value="0">Quản trị viên</option>
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="form-label required">Mật khẩu</label>
                                <div className="passwordField">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        className={`form-control ${errorMessages.password?.length > 0 ? "is-invalid" : ""}`}
                                        ref={password}
                                        autoComplete="new-password"
                                        placeholder="Nhập mật khẩu"
                                    />
                                    <button
                                        type="button"
                                        className="passwordToggleBtn"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                                        tabIndex={-1}
                                    >
                                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                                    </button>
                                </div>
                                <span className="invalid-feedback">{errorMessages.password}</span>
                            </div>
                            <div className="mb-3">
                                <label className="form-label required">Xác nhận mật khẩu</label>
                                <div className="passwordField">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        className={`form-control ${errorMessages.confirmPassword?.length > 0 ? "is-invalid" : ""}`}
                                        ref={confirmPassword}
                                        autoComplete="new-password"
                                        placeholder="Nhập lại mật khẩu"
                                    />
                                    <button
                                        type="button"
                                        className="passwordToggleBtn"
                                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                                        aria-label={showConfirmPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                                        tabIndex={-1}
                                    >
                                        {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                                    </button>
                                </div>
                                <span className="invalid-feedback">{errorMessages.confirmPassword}</span>
                            </div>
                        </form>
                    </div>

                    <div className="modal-footer">
                        <button className="btn btn-primary" onClick={handleOnSubmit}>
                            Lưu thay đổi
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CreateUserModal;
